function Features() {
  const features = [
    "Live System Monitoring",
    "AI Incident Prediction",
    "Anomaly Detection",
    "Root Cause Analysis",
    "AI Recommendations",
    "Incident Management"
  ];

  return (
    <div>
      <h1>Our Features</h1>

      {features.map((feature, index) => (
        <div key={index}>
          <h3>{feature}</h3>
        </div>
      ))}
    </div>
  );
}

export default Features;
