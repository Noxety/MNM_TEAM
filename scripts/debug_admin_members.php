<?php
require __DIR__.'/../vendor/autoload.php';
$app = require_once __DIR__.'/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
// login as admin first via session? Simpler: create request with auth using acting as? Use kernel with authenticated request via middleware? We'll just inspect route binding? Instead use tinker? Let's instead check by running a feature test dump.
echo "placeholder\n";
