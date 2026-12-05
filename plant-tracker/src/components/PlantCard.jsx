import monsteraImage from '../assets/monstera deliciosa.png';

export default function PlantCard({ plant }) {
  const isHealthy = plant.status === 'Healthy';

  return (
    <article className="plant-card">
      <div className="plant-card__image">
        <img
          src={plant.imageUrl || monsteraImage}
          alt={plant.name}
          onError={(event) => {
            event.currentTarget.src = monsteraImage;
          }}
        />
        <span className={`plant-status ${isHealthy ? 'plant-status--healthy' : 'plant-status--care'}`}>
          <span className="plant-status__dot" />{plant.status || 'Needs attention'}
        </span>
      </div>
      <div className="plant-card__body">
        <div className="plant-card__title-row">
          <div>
            <span className="plant-card__kicker">YOUR PLANT</span>
            <h3>{plant.name}</h3>
          </div>
          <span className="plant-card__leaf" aria-hidden="true">✿</span>
        </div>
        <p>{isHealthy ? 'Looking lovely. Keep up your care routine.' : 'A little extra attention can make all the difference.'}</p>
        <button className="plant-card__link" type="button">
          View care schedule <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}