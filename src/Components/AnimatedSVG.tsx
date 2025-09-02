import React, { useEffect, useState } from "react";
import { useSpring, animated } from "react-spring";

window.setImmediate = window.setTimeout;

function useAnimatedPath({ toggle, delay }) {
  const [length, setLength] = useState(null);
  const animatedStyle = useSpring({
    strokeDashoffset: toggle ? 0 : length,
    strokeDasharray: length,
    delay
  });

  return {
    style: animatedStyle,
    ref: (ref) => {
      // The ref is `null` on component unmount
      if (ref) {
        setLength(ref.getTotalLength());
      }
    }
  };
}

function Checkmark({ toggle }) {
  const animationProps = useAnimatedPath({
    toggle,
    delay: 500
  });

  return (
    <animated.path
      {...animationProps}
      stroke="#4ADE80"
      strokeWidth="24"
      d="M75 153.5l68.081 77.5L235 97"
    />
  );
}

function ShieldPart({ color, d, toggle }) {
  const animationStrokeProps = useAnimatedPath({ toggle });
  const animationFillStyle = useSpring({
    fill: toggle ? color : "#fff",
    delay: 250
  });

  return (
    <animated.path
      {...animationStrokeProps}
      // as the `animationStrokeProps` have a `style` property
      // on it, it would be overriden by just passing
      // `style={animationFillStyle}`
      style={{
        ...animationStrokeProps.style,
        ...animationFillStyle
      }}
      stroke={color}
      strokeWidth="4"
      d={d}
    />
  );
}

const AnimatedSVG = () => {
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    // `setImmediate` is roughly equal to `setTimeout(() => { ... }, 0)
    // Using `setToggle` without `setImmediate` breaks the animation
    // as we first need to allow for the measurement of the `path`
    // lengths using `.getTotalLength()`
    setImmediate(() => {
      setToggle(true);
    });
  }, []);

  return (
      <div>
        <section className="animation-wrapper chill-page">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="286"
          height="334"
          fill="none"
          viewBox="0 0 286 334"
        >
          {/* Left shield part */}
          <ShieldPart
            toggle={toggle}
            d="M 143, 333 C 31.09 261.823 1 73.61 1 73.61 L 143 1 v 332 z"
            color="#A78BFA"
          />
          {/* Right shield part */}
          <ShieldPart
            toggle={toggle}
            d="M 143, 333 C 254.911 261.823 285 73.61 285 73.61 L 143 1 v 332 z"
            color="#8B5CF6"
          />
          <Checkmark toggle={toggle} />
        </svg>
        </section>
      </div>
  );
};

export default AnimatedSVG;
