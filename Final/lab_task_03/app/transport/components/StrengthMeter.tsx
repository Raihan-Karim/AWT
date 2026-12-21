
interface StrengthMeterProps {
  password: string;
}

export default function StrengthMeter({
  password,
}: StrengthMeterProps) {
  let strength = 0;

  if (password.length > 0) {
    strength = 1;
  }

  if (
    password.length >= 8 &&
    /[0-9]/.test(password)
  ) {
    strength = 2;
  }

  if (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password)
  ) {
    strength = 3;
  }

  const colors = [
    "bg-gray-200",
    "bg-red-500",
    "bg-yellow-400",
    "bg-green-500",
  ];

  const messages = [
    "Empty",
    "Weak",
    "Medium",
    "Strong",
  ];

  return (
    <div className="mt-3">
      <div className="flex gap-2">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className={
              "h-2 flex-1 rounded-full " +
              (item <= strength
                ? colors[strength]
                : "bg-gray-200")
            }
          />
        ))}
      </div>

      <p className="mt-2 text-sm text-gray-600">
        Password Strength: {messages[strength]}
      </p>
    </div>
  );
}
