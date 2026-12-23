import { Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

function VerificationSignup() {
  return (
    <Card className="md:w-5/12">
      <CardHeader className="items-center">
        <CardTitle className="flex items-center gap-2">
          <Mail className="size-4 md:size-6 text-amber-500" />
          تایید ایمیل
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>پیام تایید به ایمیل شما فرستاده شد, لطفا ایمیل خود را چک کنید.</p>
      </CardContent>
    </Card>
  );
}

export default VerificationSignup;
