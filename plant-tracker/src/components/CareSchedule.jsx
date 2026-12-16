import { useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PlantContext } from '../context/PlantContext';
import monsteraImage from '../assets/monstera deliciosa.png';

const defaultSchedule = [
  {
    icon: '⌁',
    task: 'Check soil moisture',
    frequency: 'Once a week',
    note: 'Water only when the top layer of soil feels dry.',
  },
  {
    icon: '☼',
    task: 'Check the light',
    frequency: 'Every day',
    note: 'Aim for a bright spot with indirect sunlight.',
  },
  {
    icon: '✿',
    task: 'Inspect leaves',
    frequency: 'Once a week',
    note: 'Look for pests, yellowing, or changes in the leaves.',
  },
  {
    icon: '＋',
    task: 'Feed your plant',
    frequency: 'Monthly in spring and summer',
    note: 'Follow the fertilizer label and avoid feeding dry soil.',
  },
];

const careSchedules = [
  {
    matches: ['monstera'],
    tasks: [
      { ...defaultSchedule[0], note: 'Water when the top 2–3 inches of soil feel dry.' },
      { ...defaultSchedule[1], note: 'Bright, indirect light helps support healthy growth.' },
      { icon: '↻', task: 'Rotate the pot', frequency: 'Every 2 weeks', note: 'Turn it a quarter turn for more even growth.' },
      { ...defaultSchedule[3] },
    ],
  },
  {
    matches: ['fiddle leaf fig', 'ficus lyrata'],
    tasks: [
      { ...defaultSchedule[0], note: 'Water when the top 1–2 inches of soil feel dry.' },
      { ...defaultSchedule[1], note: 'Choose a bright spot with indirect light and avoid frequent moves.' },
      { icon: '↻', task: 'Rotate the pot', frequency: 'Every 1–2 weeks', note: 'Turn it gently to encourage even growth.' },
      { ...defaultSchedule[3] },
    ],
  },
  {
    matches: ['snake plant', 'sansevieria', 'dracaena trifasciata'],
    tasks: [
      { ...defaultSchedule[0], frequency: 'Every 2–4 weeks', note: 'Let the soil dry out completely before watering.' },
      { ...defaultSchedule[1], note: 'Tolerates low light but grows best in indirect light.' },
      { ...defaultSchedule[2] },
      { ...defaultSchedule[3], frequency: 'Every 6–8 weeks in spring and summer' },
    ],
  },
];

function getSchedule(plantName) {
  const normalizedName = plantName.toLowerCase();
  return careSchedules.find(({ matches }) => matches.some((name) => normalizedName.includes(name)))?.tasks
    ?? defaultSchedule;
}

function PlantScheduleCard({ plant }) {
  const plantId = plant._id ?? plant.id ?? plant.name;
  return (
    <article className="schedule-plant-card">
      <img src={plant.imageUrl || monsteraImage} alt="" />
      <div className="schedule-plant-card__body">
        <span className="plant-card__kicker">PERSONAL CARE ROUTINE</span>
        <h2>{plant.name}</h2>
        <p>Simple reminders to help you keep an eye on your plant’s needs.</p>
        <Link className="button button--primary" to={`/care-schedule/${encodeURIComponent(String(plantId))}`}>
          View care schedule <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function CareSchedule() {
  const { state } = useContext(PlantContext);
  const { plantId } = useParams();

  if (!plantId) {
    return (
      <section className="care-schedule-page">
        <div className="page-intro">
          <span className="eyebrow">GENTLE, PERSONAL ROUTINES</span>
          <h1>Your care <em>schedule.</em></h1>
          <p>Choose a plant to see a suggested routine. Always check its soil and adjust for your home and the season.</p>
        </div>
        {state.plants.length > 0 ? (
          <div className="schedule-plant-list">
            {state.plants.map((plant) => (
              <PlantScheduleCard key={plant._id ?? plant.id ?? plant.name} plant={plant} />
            ))}
          </div>
        ) : (
          <div className="empty-garden">
            <span className="empty-garden__icon" aria-hidden="true">✿</span>
            <h2>Your schedule starts with a plant</h2>
            <p>Add a plant to your garden to see its care routine.</p>
            <Link className="button button--primary" to="/">Go to my garden</Link>
          </div>
        )}
      </section>
    );
  }

  const plant = state.plants.find((item) =>
    String(item._id ?? item.id ?? item.name) === plantId
  );

  if (!plant) {
    return (
      <section className="care-schedule-page">
        <div className="empty-garden">
          <h1>We couldn’t find that plant</h1>
          <p>It may have been removed from your garden.</p>
          <Link className="button button--primary" to="/care-schedule">Back to care schedules</Link>
        </div>
      </section>
    );
  }

  const tasks = getSchedule(plant.name || '');

  return (
    <section className="care-schedule-page">
      <Link className="schedule-back-link" to="/care-schedule">← All care schedules</Link>
      <div className="schedule-detail">
        <div className="schedule-detail__plant">
          <img src={plant.imageUrl || monsteraImage} alt={plant.name} />
          <div>
            <span className="eyebrow">A ROUTINE FOR YOUR PLANT</span>
            <h1>{plant.name}<em> care schedule.</em></h1>
            <p>Use this as a gentle guide. Your plant’s soil, light, and the season all affect how often it needs care.</p>
          </div>
        </div>

        <div className="schedule-task-list">
          {tasks.map((task) => (
            <article className="schedule-task" key={task.task}>
              <span className="schedule-task__icon" aria-hidden="true">{task.icon}</span>
              <div className="schedule-task__copy">
                <h2>{task.task}</h2>
                <p>{task.note}</p>
              </div>
              <span className="schedule-task__frequency">{task.frequency}</span>
            </article>
          ))}
        </div>

        <aside className="schedule-note">
          <span aria-hidden="true">✦</span>
          <p><strong>A little flexibility helps.</strong> These are general suggestions, not fixed reminders. Check the soil before watering and adapt the routine to your plant’s response.</p>
        </aside>
      </div>
    </section>
  );
}
