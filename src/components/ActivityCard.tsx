type ActivityItemProps = {
  name: string,
  checked: boolean,
  onClick: () => void
}

function ActivityItemCard({ name, checked, onClick }: ActivityItemProps) {
  return(
    <>
      {checked ? (
        <button onClick={onClick} className='flex flex-row items-center justify-end text-xl font-bold py-1.5 px-3 rounded-md border-0 focus:outline-0 text-neutral-100 hover:text-neutral-200 bg-green-400 hover:bg-green-600 transition transition-color ease-in-out delay-50'>
          <h6 className='w-full text-center'>{name}</h6>
          <input type="checkbox" checked={checked} disabled={true} className='form-checkbox rounded-sm focus:ring-0 checked:ring-0 text-neutral-100 bg-neutral-200 checked:text-transparent' />
        </button>
      ) : (
        <button onClick={onClick} className='flex flex-row items-center justify-end text-xl font-bold py-1.5 px-3 rounded-md border-0 focus:outline-0 text-neutral-100 hover:text-neutral-200 bg-neutral-500 hover:bg-neutral-700 transition transition-color ease-in-out delay-50'>
          <h6 className='w-full text-center'>{name}</h6>
          <input type="checkbox" checked={checked} disabled={true} className='form-checkbox rounded-sm focus:ring-0 checked:ring-0 text-neutral-100 bg-neutral-200 checked:text-green-400' />
        </button>
      )}
    </>
  );
}

export default ActivityItemCard;