<?php

$host = "localserver";
$user = "root";
$pass = "";
$db = "innovex";
 
$conn = new mysqli($host, $user, $pass, $db);
 if ($cann-> connect_error){
    die("mistke in connect with database" . $conn->connect_error);
 }
 
