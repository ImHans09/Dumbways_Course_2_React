import './App.css';
import { useState } from 'react';
import ActivityItemCard from './components/ActivityCard';

function App() {
  const [activities, setActivities] = useState([
    { id: 1, name: 'Activity 01', checked: false },
    { id: 2, name: 'Activity 02', checked: false },
    { id: 3, name: 'Activity 03', checked: false }
  ]);
  const updateActivityChecked = (id: number, checked: boolean) => {
    setActivities(activities => activities.map(
      activity => activity.id === id ? { ...activity, checked: checked } : activity
    ));
  }

  return (
    <div className='flex flex-col gap-10'>
      <h1 className='font-bold'>To Do List App ✅️</h1>
      <ul className='flex flex-col gap-3'>
        {activities.map(activity => (
          <ActivityItemCard 
            name={activity.name}
            checked={activity.checked}
            onClick={() => { updateActivityChecked(activity.id, !activity.checked) }}
          />
        ))}
      </ul>
      <div className='pt-4'>
        <form action="#">
          <fieldset>
            <div className='flex flex-col gap-1'>
              <legend className='text-start text-lg text-neutral-100'>Add new activity</legend>
              <input className='w-full py-1.5 px-3 text-slate-800 rounded-md focus:outline-0 focus:ring-2 focus:ring-sky-500 bg-slate-100' type="text" aria-label='Input activity' placeholder='Type activity name' />
              <button type='button' className='font-bold mt-2 py-1.5 border-0 focus:outline-0 rounded-md text-neutral-200 hover:text-neutral-300 bg-sky-500 hover:bg-sky-700 transition transition-color ease-in-out delay-50'>Add activity</button>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
}

export default App;
