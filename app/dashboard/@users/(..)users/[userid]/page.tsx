import { Card } from "../../../../components/card";

export default async function User({
  params,
}: {
  params: Promise<{ userid: string }>;
}) {
  const userid = (await params).userid;
  return (
    <div>
      <Card>Intercepted User : {userid}</Card>
    </div>
  );
}
