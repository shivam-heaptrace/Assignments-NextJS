import { Card } from "../../components/card";
import "../../../styles/style.css";

export default async function User({
  params,
}: {
  params: Promise<{ userid: string }>;
}) {
  const userid = (await params).userid;
  return (
    <div
      style={{
        margin: "100px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="child"
        style={{
          gap: "20px",
          width: "350px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Card>User id {userid}</Card>
      </div>
    </div>
  );
}
