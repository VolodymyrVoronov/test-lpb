const GradientTest = () => {
  // --- Gradient 1 (110deg) Stops ---
  const orangeStart = 0;
  const orangeEnd = 33;

  const greenStart = 33;
  const greenEnd = 50;

  const blueStart = 50;
  const blueEnd = 60;

  const greyLightStart = 60; // Start of the Transparent area
  const greyLightEnd = 67; // End of the Transparent area

  // --- Gradient 2 (90deg) Stops ---
  const greyDarkStart = 0;
  const greyDarkEnd = 67;

  const COLORS = {
    orange: "#FF9900",
    green: "#00B33C",
    blue: "#007BFF",
    greyDark: "grey",
  };

  const backgroundStyle = {
    backgroundImage: `
      linear-gradient(
        110deg,
        /* Orange */
        ${COLORS.orange} ${orangeStart}%,
        ${COLORS.orange} ${orangeEnd}%,
        /* Green */
        ${COLORS.green} ${greenStart}%,
        ${COLORS.green} ${greenEnd}%,
        /* Blue */
        ${COLORS.blue} ${blueStart}%,
        ${COLORS.blue} ${blueEnd}%,
        /* Transparent area to show the 90deg background */
        transparent ${greyLightStart}%,
        transparent ${greyLightEnd}%,
        /* CRITICAL FIX: Make sure the rest is transparent */
        transparent 100%
      ),
      linear-gradient(
        90deg,
        ${COLORS.greyDark} ${greyDarkStart}%,
        ${COLORS.greyDark} ${greyDarkEnd}%,
        /* CRITICAL: Must include a color stop at 100% if the last stop is less than 100% */
        lightgrey ${greyDarkEnd}% 100%
      )
    `,
    width: "100%",
  };

  return (
    <div style={backgroundStyle}>
      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium totam
      officia, dolore neque voluptates nam ab nesciunt obcaecati asperiores
      cupiditate dolorum, quam reprehenderit ea rerum quae iure iusto adipisci.
      Vitae!
    </div>
  );
};

export default GradientTest;
