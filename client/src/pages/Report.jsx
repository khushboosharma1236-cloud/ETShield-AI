import { useSearchParams } from "react-router-dom";

export default function Report() {

  const [searchParams] = useSearchParams();

  const phone = searchParams.get("phoneNumber");
  const score = searchParams.get("score");
  const risk = searchParams.get("risk");
  const transcript = searchParams.get("transcript");

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-8">

      <div className="bg-white w-[700px] p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-2">
          ET Shield AI
        </h1>

        <h2 className="text-xl text-center text-red-600 font-bold mb-6">
          Cyber Scam Analysis Report
        </h2>

        <hr className="mb-6"/>

        <p><b>Phone Number :</b> {phone}</p>

        <p><b>Threat Score :</b> {score}%</p>

        <p><b>Risk Level :</b> {risk}</p>

        <br/>

        <p><b>Transcript</b></p>

        <div className="border rounded p-3 bg-gray-100">
          {transcript}
        </div>

        <br/>

        <p><b>Recommendation</b></p>

        <ul className="list-disc ml-6">
          <li>Do not share OTP.</li>
          <li>Disconnect the call immediately.</li>
          <li>Block the caller.</li>
          <li>Report the incident on Cyber Crime Helpline.</li>
        </ul>

        <br/>

        <div className="bg-red-100 p-4 rounded">

          <h3 className="font-bold text-red-700">
            📞 Cyber Crime Helpline : 1930
          </h3>

          <p>🌐 https://cybercrime.gov.in</p>

        </div>

      </div>

    </div>
  );
}