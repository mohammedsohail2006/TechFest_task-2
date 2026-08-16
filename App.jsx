import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import "./App.css";

function Robot() {
  return (
    <Float speed={2} rotationIntensity={2}>
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="cyan" />
      </mesh>
    </Float>
  );
}

function App() {
  return (
    <>
      <div className="hero">
        <Canvas>
          <ambientLight intensity={1.5} />
          <pointLight position={[10, 10, 10]} />

          <Stars />

          <Robot />

          <OrbitControls
            enableZoom={false}
            autoRotate
            autoRotateSpeed={2}
          />
        </Canvas>

        <div className="overlay">
          <h1>TECHFEST 2077</h1>
          <p>Experience the Future of Innovation</p>
          <button>Explore</button>
        </div>
      </div>

      <section>
        <h2>AI & Robotics</h2>
        <p>
          Discover futuristic technologies, AI systems,
          robotics competitions and innovation showcases.
        </p>
      </section>

      <section>
        <h2>Interactive Experiences</h2>
        <p>
          Immersive 3D environments and next-generation
          digital experiences.
        </p>
      </section>

      <section>
        <h2>Future Starts Here</h2>
        <p>
          Join thousands of innovators shaping tomorrow.
        </p>
      </section>
    </>
  );
}

export default App;