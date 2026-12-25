<?php

namespace App\Http\Controllers\Api\V1;

use App\Events\OrderCreated;
use App\Events\OrderPaid;
use App\Http\Controllers\Back\LoyaltyPointController;
use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\Carrier\CarrierCollection;
use App\Http\Resources\Api\V1\Gateway\GatewayCollection;
use App\Http\Resources\Api\V1\Order\OrderCollection;
use App\Http\Resources\Api\V1\Order\OrderResource;
use App\Jobs\CancelOrder;
use App\Models\Campaign;
use App\Models\Carrier;
use App\Models\Gateway;
use App\Models\Order;
use App\Models\Product;
use App\Models\Transaction;
use App\Models\User;
use App\Models\WalletHistory;
use Carbon\Carbon;
use Exception;
use Illuminate\Http\Request;
use App\Http\Requests\Back\Order\OrderStoreRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Shetabit\Multipay\Invoice;
use Shetabit\Payment\Facade\Payment;
use Themes\DefaultTheme\src\Requests\StoreOrderRequest;

class OrderController extends Controller
{

    /**
     * @OA\Get(
     *     path="/v1/orders",
     *     summary="Show order details",
     *     description="Show details of a specific order",
     *     tags={"Order"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="order", type="object"),
     *                 @OA\Property(property="gateways", type="array", @OA\Items(type="object")),
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Not Found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *         )
     *     )
     * )
     */
    public function index()
    {
        $orders = auth()->user()->orders()->latest()->paginate(10);

        return $this->respondWithResource(new OrderCollection($orders));
    }

    /**
     * @OA\Get(
     *     path="/v1/orders/{order}",
     *     summary="Show order details",
     *     description="Show details of a specific order",
     *     tags={"Order"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Parameter(
     *         name="order",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="integer"),
     *         description="Order ID"
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="order", type="object"),
     *                 @OA\Property(property="gateways", type="array", @OA\Items(type="object")),
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Not Found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function show(Order $order)
    {
        if ($order->user_id != auth()->user()->id) {
            abort(404);
        }

        $gateways = Gateway::active()->get();
        $wallet   = auth()->user()->getWallet();

        return $this->respondWithResource(new OrderResource($order),200);
    }

    /**
     * @OA\Post(
     *     path="/v1/orders",
     *     summary="Create a new order",
     *     description="Create a new order for the authenticated user",
     *     tags={"Order"},
     *     security={{"BearerAuth":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="John Doe"),
     *             @OA\Property(property="mobile", type="string", example="09123456789"),
     *             @OA\Property(property="gateway", type="string", example="wallet"),
     *             @OA\Property(property="description", type="string", example="Order description"),
     *             @OA\Property(property="province_id", type="integer", example=1),
     *             @OA\Property(property="city_id", type="integer", example=1),
     *             @OA\Property(property="address", type="string", example="123 Main St"),
     *             @OA\Property(property="carrier_id", type="integer", example=1)
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="gateways", type="array", @OA\Items(type="object")),
     *                 @OA\Property(property="wallet", type="object")
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Bad Request",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Error message"),
     *             @OA\Property(property="error_code", type="integer", example=400)
     *         )
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Validation error"),
     *         )
     *     )
     * )
     */
    public function store(StoreOrderRequest $request)
    {
        if(auth()->user()->cart->carrier_id)
            return  $this->respondError('نحوه ارسال انتخاب نشده است');
        $user = auth()->user();

        $cart = $user->cart;

        if (!$cart || !$cart->products->count() || !check_cart_quantity()) {
            return $this->respondSuccess('محصولی انتخاب نکردید');
        }
//
//        if (!check_cart_discount()['status']) {
//            return redirect()->route('front.checkout');
//        }

        $gateway  = Gateway::where('key', $request->gateway)->first();
        $data     = $request->validated();

        $data['price']              = $cart->finalPrice();
        $data['discount_amount']    = $cart->totalDiscount();
        $data['discount_id']        = $cart->discount_id;
        $data['shipping_cost']      = $cart->shippingCostAmount();
        $data['status']             = 'unpaid';
        $data['weight']             = $cart->weight();
        $data['user_id']            = $user->id;

        if (option('reserve_orders_enabled')) {
            $data['reserve'] = $cart->reserved();
        }

        if ($gateway) {
            $data['gateway_id']         = $gateway->id;
        }

        if ($cart->hasPhysicalProduct() && !$cart->reserved()) {
            $carrier_result = $cart->canUseCarrier($request->carrier_id);

            if (!$carrier_result['status']) {
                return $this->respondError('s');
//                return redirect()->back()->withInput()->withErrors([q
//                    'carrier_id' => $carrier_result['message'],
//                ]);
            }
        }

        $order = Order::create($data);

        //add cart products to order
        foreach ($cart->products as $product) {

            $price = $product->prices()->find($product->pivot->price_id);

            if ($price) {
                $order->items()->create([
                    'product_id'      => $product->id,
                    'title'           => $product->title,
                    'price'           => $price->salePrice(),
                    'real_price'      => $price->regularPrice(),
                    'quantity'        => $product->pivot->quantity,
                    'discount'        => $price->discount(),
                    'price_id'        => $product->pivot->price_id,
                ]);
            }
        }

        if ($cart->send_reserved_orders) {
            $orders_id = $user->orders()->reserved()->paid()->pluck('id')->toArray();

            $order->reservedOrders()->sync($orders_id);

            $user->orders()->reserved()->paid()->update([
                'reserve'       => false,
                'main_order_id' => $order->id
            ]);
        }

        $cart->delete();

        // cancel order after $minutes
        $minutes = option('orders_cancel_time', 60);
        CancelOrder::dispatch($order)->delay(now()->addMinutes($minutes));

        event(new OrderCreated($order));

        return $this->pay($order, $request);
    }
    /**
     * @OA\Post(
     *     path="/v1/orders/{order}/pay",
     *     summary="Pay for an order",
     *     description="Pay for a specific order",
     *     tags={"Order"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Parameter(
     *         name="order",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="integer"),
     *         description="Order ID"
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="gateway", type="string", example="wallet")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *                 @OA\Property(property="order", type="object"),
     *                 @OA\Property(property="gateways", type="array", @OA\Items(type="object")),
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Bad Request",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="error_code", type="integer", example=400)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Not Found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *         )
     *     )
     * )
     */
    public function pay(Order $order, Request $request)
    {
        if ($order->user_id != auth()->user()->id) {
            abort(404);
        }

        if ($order->status != 'unpaid') {
            return $this->respondError('سفارش شما کنسل شده');
        }

        if ($order->price == 0) {
            return $this->orderPaid($order);
        }

        $gateways = Gateway::active()->pluck('key')->toArray();

        $request->validate([
            'gateway' => 'required|in:wallet,' . implode(',', $gateways)
        ]);

        $gateway = $request->gateway;

        if ($gateway == 'wallet') {
            return $this->payUsingWallet($order);
        }

        try {

            $gateway_configs = get_gateway_configs($gateway);

            return Payment::via($gateway)->config($gateway_configs)->callbackUrl(
                route('front.orders.verify', ['gateway' => $gateway]))->purchase(
                (new Invoice)->amount(intval($order->price)),
                function ($driver, $transactionId) use ($order, $gateway) {
                    DB::table('transactions')->insert([
                        'status'               => false,
                        'amount'               => $order->price,
                        'factorNumber'         => $order->id,
                        'mobile'               => auth()->user()->username,
                        'message'              => trans('front::messages.controller.port-transaction') . $gateway,
                        'transID'              => (string) $transactionId,
                        'token'                => (string) $transactionId,
                        'user_id'              => auth()->user()->id,
                        'transactionable_type' => Order::class,
                        'transactionable_id'   => $order->id,
                        'gateway_id'           => Gateway::where('key', $gateway)->first()->id,
                        "created_at"           => Carbon::now(),
                        "updated_at"           => Carbon::now(),
                    ]);

                    session()->put('transactionId', (string) $transactionId);
                    session()->put('amount', $order->price);
                }
            )->pay()->render();
        } catch (Exception $e) {
            return $this->respondError([
                'order' => $order,
                'transaction-error' => $e->getMessage(),
                'order_id' => $order->id
            ]);
        }
    }
    /**
     * @OA\Post(
     *     path="/v1/orders/verify/{gateway}",
     *     summary="Verify payment for an order",
     *     description="Verify payment for a specific order",
     *     tags={"Order"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Parameter(
     *         name="gateway",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="string"),
     *         description="Payment gateway"
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="order", type="object"),
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Bad Request",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Error message"),
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Not Found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *             @OA\Property(property="error_code", type="integer", example=404)
     *         )
     *     )
     * )
     */
    public function verify($gateway)
    {
        $transactionId = session()->get('transactionId');
        $amount = session()->get('amount');

        $transaction = Transaction::where('status', false)->where('transID', $transactionId)->firstOrFail();

        $order = $transaction->transactionable;

        $gateway_configs = get_gateway_configs($gateway);

        try {
            $receipt = Payment::via($gateway)->config($gateway_configs);

            if ($amount) {
                $receipt = $receipt->amount(intval($amount));
            }

            $receipt = $receipt->transactionId($transactionId)->verify();

            DB::table('transactions')->where('transID', (string) $transactionId)->update([
                'status'               => 1,
                'amount'               => $order->price,
                'factorNumber'         => $order->id,
                'mobile'               => $order->mobile,
                'traceNumber'          => $receipt->getReferenceId(),
                'message'              => $transaction->message . '<br>' . trans('front::messages.controller.successful-payment') . $gateway,
                'updated_at'           => Carbon::now(),
            ]);

            return $this->orderPaid($order);
        } catch (\Exception $exception) {

            DB::table('transactions')->where('transID', (string) $transactionId)->update([
                'message'              => $transaction->message . '<br>' . $exception->getMessage(),
                "updated_at"           => Carbon::now(),
            ]);

            return $this->respondError(['order' => $order,'transaction-error' => $exception->getMessage()]);
        }
    }
    private function payUsingWallet(Order $order)
    {
        $wallet  = $order->user->getWallet();
        $amount  = intval($wallet->balance() - $order->price);

        if ($amount >= 0) {
            $result = $order->payUsingWallet();

            if ($result) {
                return $this->orderPaid($order);
            }
        }

        $gateway = Gateway::active()->orderBy('ordering')->first();
        $amount  = abs($amount);

        if (!$gateway) {
            return $this->respondError(['order' => $order,
                'transaction-error' => trans('front::messages.controller.active-port'),
                'order_id' => $order->id]);
        }

        $history = $wallet->histories()->create([
            'type'        => 'deposit',
            'amount'      => $amount,
            'description' => trans('front::messages.controller.online-wallet-recharge'),
            'source'      => 'user',
            'status'      => 'fail',
            'order_id'    => $order->id
        ]);

        try {
            $gateway         = $gateway->key;
            $gateway_configs = get_gateway_configs($gateway);

            return Payment::via($gateway)->config($gateway_configs)
                ->callbackUrl(route('front.wallet.verify', ['gateway' => $gateway]))
                ->purchase(
                (new Invoice)->amount($amount),
                function ($driver, $transactionId) use ($history, $gateway, $amount) {
                    DB::table('transactions')->insert([
                        'status'               => false,
                        'amount'               => $amount,
                        'factorNumber'         => $history->id,
                        'mobile'               => auth()->user()->username,
                        'message'              => trans('front::messages.controller.port-transaction') . $gateway,
                        'transID'              => $transactionId,
                        'token'                => $transactionId,
                        'user_id'              => auth()->user()->id,
                        'transactionable_type' => WalletHistory::class,
                        'transactionable_id'   => $history->id,
                        'gateway_id'           => Gateway::where('key', $gateway)->first()->id,
                        "created_at"           => Carbon::now(),
                        "updated_at"           => Carbon::now(),
                    ]);

                    session()->put('transactionId', $transactionId);
                    session()->put('amount', $amount);
                }
            )->pay()->render();
        } catch (Exception $e) {
            return $this->respondError([
                'order' => $order,
                'transaction-error' => $e->getMessage(),
                'order_id' => $order->id
            ]);
        }
    }

    private function getEligibleCampaign(int $userPoints): ?Campaign
    {
        return Campaign::where('required_points', '<=', $userPoints)
            ->orderBy('required_points', 'desc')
            ->first();
    }
    private function orderPaid(Order $order)
    {
        $order->update([
            'status' => 'paid',
        ]);

        $userPoints =  (new LoyaltyPointController())->calculatePoint($order->user);
        $campaign = $this->getEligibleCampaign($userPoints);

        if ($campaign && $campaign->discount) {
            $discountCode = $campaign->discount->code;
            $message = "شما شامل کمپین '{$campaign->name}' شدید! کد تخفیف: {$discountCode}";

            $this->sendSms($order->user->phone, $message);
        }
        event(new OrderPaid($order));
        return $this->respondSuccess([
            'order' => $order,
            'success' => true
        ]);
    }

    /**
     * @OA\Get(
     *     path="/v1/carriers",
     *     summary="Show all Carriers details",
     *     description="Show details of a specific Carriers",
     *     tags={"Carrier"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="order", type="object"),
     *                 @OA\Property(property="gateways", type="array", @OA\Items(type="object")),
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Not Found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *         )
     *     )
     * )
     */

    public function carriers()
    {
        $carriers = Carrier::all();
        return $this->respondWithResourceCollection(new CarrierCollection($carriers));
    }
    /**
     * @OA\Get(
     *     path="/v1/gateways",
     *     summary="Show all gateways details",
     *     description="Show details of a specific gateways",
     *     tags={"Gateway"},
     *     security={{"BearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=true),
     *             @OA\Property(property="result", type="object",
     *                 @OA\Property(property="order", type="object"),
     *                 @OA\Property(property="gateways", type="array", @OA\Items(type="object")),
     *             ),
     *             @OA\Property(property="message", type="string", example=null)
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Not Found",
     *         @OA\JsonContent(
     *             @OA\Property(property="success", type="boolean", example=false),
     *             @OA\Property(property="message", type="string", example="Not Found"),
     *         )
     *     )
     * )
     */

    public function gateways()
    {
        $gateways =  Gateway::active()->orderBy('ordering')->get();
        return $this->respondWithResourceCollection(new GatewayCollection($gateways));
    }
}
