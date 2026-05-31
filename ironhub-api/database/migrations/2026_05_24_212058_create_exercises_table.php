<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('exercises', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('muscle_group');
            $table->enum('difficulty', ['beginner', 'intermediate', 'advanced']);
            $table->text('description')->nullable();
            $table->string('video_url')->nullable();
            $table->string('equipment')->nullable();
            $table->integer('sets')->default(3);
            $table->string('reps')->default('10');
            $table->string('rest_time')->default('60s');
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('exercises'); }
};