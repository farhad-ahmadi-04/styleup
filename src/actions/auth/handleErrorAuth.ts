function handleErrorAuth(error: {
  status?: number;
  name?: string;
  code?: string;
}) {
  if (error.status === 429)
    return "تعداد درخواست‌ها زیاد است، کمی بعد دوباره امتحان کنید";
  if (error.name === "AuthRetryableFetchError")
    return "ارتباط با سرور برقرار نشد، اینترنت یا VPN را بررسی کنید";

  switch (error.code) {
    case "invalid_credentials":
      return "رمز یا ایمیل اشتباه است";
    case "email_not_confirmed":
      return "ابتدا ایمیل خود را تأیید کنید";
    case "user_already_exists":
      return "این ایمیل قبلاً ثبت شده است، لطفاً وارد شوید";
    case "weak_password":
      return "رمز عبور ضعیف است";
    default:
      return "مشکلی پیش آمده، دوباره امتحان کنید";
  }
}

export default handleErrorAuth;
