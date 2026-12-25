<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateLandingAttributesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
//        Schema::create('landing_attributes', function (Blueprint $table) {
//            $table->id();
//            $table->unsignedBigInteger('landing_id');
//            $table->string('name');
//            $table->string('value');
//            $table->timestamps();
//            $table->foreign('landing_id')->references('id')->on('landings');
//        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('landing_attributes');
    }
}
