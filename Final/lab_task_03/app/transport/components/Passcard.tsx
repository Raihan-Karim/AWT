
interface PassCardProps {
  name: string;
  studentId: string;
  route: string;
  slot: string;
  months: string;
  onReset: () => void;
}

export default function PassCard({
  name,
  studentId,
  route,
  slot,
  months,
  onReset,
}: PassCardProps) {
  const totalFee = Number(months) * 1500;

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-green-200 bg-white p-8 shadow-lg">
      <div className="mb-6 text-center">
        <div className="text-5xl">🎉</div>
        <h2 className="mt-3 text-2xl font-bold text-green-700">
          Application Successful!
        </h2>
        <p className="mt-2 text-gray-500">
          Your transport pass application is confirmed.
        </p>
      </div>

      <div className="space-y-4 rounded-xl bg-gray-50 p-5">
        <p><strong>Full Name:</strong> {name}</p>
        <p><strong>Student ID:</strong> {studentId}</p>
        <p><strong>Route:</strong> {route}</p>
        <p><strong>Pickup Slot:</strong> {slot}</p>
        <p><strong>Months:</strong> {months}</p>

        <div className="border-t pt-4">
          <p className="text-xl font-bold text-green-700">
            Total fare payable: {totalFee.toLocaleString()} Tk
          </p>
        </div>
      </div>

      <button
        onClick={onReset}
        className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Apply Again
      </button>
    </div>
  );
}

