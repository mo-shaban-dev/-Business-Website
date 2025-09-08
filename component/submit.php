<?php

// connect to the database
require_once 'db.php';

// the data from the form
$name = $_POST['fullName'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$service = $_POST['service'];
$message = $_POST['message'];

// chack on name and email
if (empty($name) || empty($email)) {
    die("من فضلك يرجى اداخل اسمك الحقيق مع ادخال بريدك الالكتروني لكي يتم التواصل معك ");
}

// prepare the sql statment
$stmt = $conn->prepare("INSERT INTO  leads (name, email, phone, service, message) VALUES (?, ?, ?, ?, ?)");

// bind the parameters
$stmt->bind_param('sssss', $name, $email, $phone, $service, $message);

// execute the statement
if ($stmt->execute()) {
    echo "تم الارسال بنجاح سيتم التواصل معك في اقرب وقت ممكن";
} else {
    echo "خطأ اثناء الارسال اعد المحاولة مرة اخرى ";
}
