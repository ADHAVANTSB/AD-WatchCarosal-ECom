export function BootScreen({ hidden }: { hidden: boolean }) {
  return (
    <div className={`boot-screen ${hidden ? 'is-hidden' : ''}`} aria-hidden={hidden}>
      <div className="boot-inner">
        <span className="boot-eyebrow">The watch gallery</span>
        <strong>ADHAVAN</strong>
        <div className="boot-track">
          <span />
        </div>
        <p>Preparing the collection</p>
      </div>
    </div>
  );
}
