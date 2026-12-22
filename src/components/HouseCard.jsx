function HouseCard({ house, onOpen }) {
  return (
    <button className="house-card" type="button" onClick={() => onOpen(house.id)}>
      <div className="card-heading">
        <h3>{house.houseNumber}</h3>
        <span className={`status ${house.occupancyStatus.toLowerCase()}`}>
          {house.occupancyStatus.replace('_', ' ')}
        </span>
      </div>
      <dl>
        <div>
          <dt>Floor</dt>
          <dd>{house.floor}</dd>
        </div>
        <div>
          <dt>Configuration</dt>
          <dd>{house.configuration}</dd>
        </div>
      </dl>
      <span className="view-link">View details →</span>
    </button>
  )
}

export default HouseCard
