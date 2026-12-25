<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateLandingsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
//        Schema::create('landings', function (Blueprint $table) {
//            $table->id();
//            $table->string('title')->nullable();
//            $table->string('slug')->nullable()->index()->unique();
//            $table->string('image')->nullable();
//            $table->string('video')->nullable();
//            $table->string('phone_number')->nullable();
//            $table->text('short_description')->nullable();
//            $table->boolean('published')->default(0);
//            $table->string('view')->nullable();
//            $table->text('content')->nullable();
//            $table->boolean('show_in_main')->default(0);
//            $table->unsignedBigInteger('project_id');
//            $table->unsignedBigInteger('user_id');
//            $table->timestamps();
//
//            $table->foreign('project_id')->references('id')->on('projects');
//            $table->foreign('user_id')->references('id')->on('users');
//
//        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('landings');
    }
}
