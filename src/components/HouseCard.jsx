import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'

function HouseCard({ house, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(house.id)}
      className="house-card"
    >
      <div className="card-heading">
        <h2>{house.houseNumber}</h2>
        <span className="status configuration">{house.configuration}</span>
      </div>
      <dl>
        <div>
          <dt>Floor</dt>
          <dd>{house.floorNumber === 0 ? 'Ground' : house.floorNumber}</dd>
        </div>
        <div>
          <dt>Configuration</dt>
          <dd>{house.configuration}</dd>
        </div>
      </dl>
      <span className="view-link">
        View details <ArrowForwardRoundedIcon className="house-arrow" sx={{ fontSize: '1rem', verticalAlign: 'middle' }} />
      </span>
    </button>
  )
}

export default HouseCard
