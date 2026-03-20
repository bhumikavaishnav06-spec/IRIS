import "./sideAnimation.css"

function SideAnimation() {
  return (
    <>
      {/* LEFT SIDE */}
      <div className="side left">
        <div className="mini-scene">
          <div className="mini-road-line"></div>

          <div className="mini-car">
            <div className="light"></div>
          </div>

          <div className="mini-pothole"></div>
          <div className="mini-alert">⚠</div>
        </div>
      </div>

      {/* RIGHT SIDE (REVERSE) */}
      <div className="side right">
        <div className="mini-scene reverse">
          <div className="mini-road-line"></div>

          <div className="mini-car">
            <div className="light"></div>
          </div>

          <div className="mini-pothole"></div>
          <div className="mini-alert">⚠</div>
        </div>
      </div>
    </>
  )
}

export default SideAnimation