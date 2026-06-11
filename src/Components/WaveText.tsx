interface WaveTextProps {
  text: string;
}

const WaveText: React.FC<WaveTextProps> = ({ text }) => {
  return (
    <h1 className="wave text-2xl sm:text-4xl md:text-4xl lg:text-4xl font-bold ">
      {text.split("/").map((char: string, i: number) => (
        <span
          key={i}
          style={{ animationDelay: `${i * 0.08}s` }}
        >
          {char}
        </span>
      ))}
    </h1>
  );
};

export default WaveText;
