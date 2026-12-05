export default function DiagnosticForm() {
  return (
    <div className="diagnostic-page">
      <section className="page-intro">
        <span className="eyebrow"><span className="eyebrow__dot" /> PLANT HEALTH CHECK</span>
        <h1>A closer look starts here.</h1>
        <p>Tell us what you’re noticing. A few details can help you choose the right next step for your plant.</p>
      </section>

      <div className="diagnostic-layout">
        <section className="diagnostic-card">
          <div className="diagnostic-card__heading">
            <div>
              <span className="eyebrow">LET’S TAKE IT STEP BY STEP</span>
              <h2>What’s going on with your plant?</h2>
            </div>
            <span className="diagnostic-card__icon" aria-hidden="true">✿</span>
          </div>

          <form className="diagnostic-form">
            <div className="form-field">
              <label htmlFor="plant-name">Plant name</label>
              <input id="plant-name" type="text" className="form-control" placeholder="e.g., Fiddle-leaf fig" />
            </div>

            <div className="form-field">
              <label htmlFor="plant-photo">Add a photo <span>Optional, but helpful</span></label>
              <div className="upload-area">
                <span className="upload-area__icon" aria-hidden="true">↑</span>
                <div><strong>Choose a photo</strong><span>Clear photos of the leaves work best</span></div>
                <input id="plant-photo" type="file" accept="image/*" />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="symptoms">What are you noticing?</label>
              <textarea id="symptoms" className="form-control" rows="4" placeholder="Yellowing leaves, brown spots, drooping..."></textarea>
            </div>

            <button type="submit" className="button button--primary diagnostic-submit">
              Continue <span aria-hidden="true">→</span>
            </button>
            <p className="form-note">Your plant’s story matters. Share only what you know so far.</p>
          </form>
        </section>

        <aside className="diagnostic-aside">
          <span className="diagnostic-aside__icon" aria-hidden="true">☼</span>
          <span className="eyebrow">A GENTLE REMINDER</span>
          <h2>Every plant has its own pace.</h2>
          <p>Changes can take time. Start with what you can see, and avoid changing too many things at once.</p>
          <div className="aside-divider" />
          <span className="diagnostic-aside__tip"><span>01</span> Look closely at new and older leaves</span>
          <span className="diagnostic-aside__tip"><span>02</span> Note recent watering or light changes</span>
        </aside>
      </div>
    </div>
  );
}