// Editorial Earth Observation — redirect to the story About scene (scene 8)
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function About() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    setLocation("/?scene=8");
  }, [setLocation]);

  return null;
}
