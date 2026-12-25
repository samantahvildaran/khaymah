<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateAboutUsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('about_us', function (Blueprint $table) {
            $table->id();
            $table->text('short_description')->nullable(); // متن کوتاه درباره ما
            $table->text('full_description')->nullable(); // متن کامل درباره ما
            $table->string('slogan')->nullable(); // شعار برند
            $table->string('middle_image')->nullable(); // آدرس عکس وسط صفحه
            $table->string('teaser_video')->nullable(); // آدرس ویدیو تیزر
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('about_us');
    }
}
