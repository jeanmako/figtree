import Grainient from "@figtree/ui/components/grainient"
export default function AuthGraininetBg() {
  return (
    <div className="absolute inset-0 -z-1 h-full w-full overflow-hidden">
      <Grainient
        color1="#514B79"
        color2="#01090B"
        color3="#30494B"
        timeSpeed={1.1}
        colorBalance={0}
        warpStrength={1}
        warpFrequency={5}
        warpSpeed={2}
        warpAmplitude={50}
        blendAngle={0}
        blendSoftness={0.3}
        rotationAmount={500}
        noiseScale={2}
        grainAmount={0.15}
        grainScale={2}
        grainAnimated={false}
        contrast={1}
        gamma={1}
        saturation={1}
        centerX={0}
        centerY={0}
        zoom={0.85}
      />
    </div>
  )
}
