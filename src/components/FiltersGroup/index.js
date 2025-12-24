import {BsSearch} from 'react-icons/bs'

import ProfileDetails from '../ProfileDetails'
import './index.css'

const FiltersGroup = props => {
  const {
    changeSearchInput,
    getJobs,
    searchInput,
    employmentTypesList,
    salaryRangesList,
    locationsList,
    changeEmployeeList,
    changeSalary,
    changeLocation,
  } = props

  const onChangeSearch = event => {
    changeSearchInput(event)
  }

  const onEnterSearch = event => {
    if (event.key === 'Enter') {
      getJobs()
    }
  }

  const renderSearchInput = () => (
    <div className="search-input-container">
      <input
        type="search"
        className="search-input"
        placeholder="Search"
        value={searchInput}
        onChange={onChangeSearch}
        onKeyDown={onEnterSearch}
      />
      <button
        type="button"
        className="search-button-container"
        onClick={getJobs}
      >
        <BsSearch className="search-icon" />
      </button>
    </div>
  )

  const renderEmploymentTypes = () => (
    <div className="employment-type-container">
      <h1 className="employment-type-heading">Type of Employment</h1>
      <ul className="employment-type-list-container">
        {employmentTypesList.map(each => (
          <li key={each.employmentTypeId} className="employee-item">
            <input
              type="checkbox"
              id={each.employmentTypeId}
              value={each.employmentTypeId}
              onChange={e => changeEmployeeList(e.target.value)}
            />
            <label htmlFor={each.employmentTypeId} className="check-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  const renderSalaryRange = () => (
    <div className="salary-range-container">
      <h1 className="salary-range-heading">Salary Range</h1>
      <ul className="salary-range-list-container">
        {salaryRangesList.map(each => (
          <li key={each.salaryRangeId} className="salary-item">
            <input
              type="radio"
              id={each.salaryRangeId}
              name="salary"
              onChange={() => changeSalary(each.salaryRangeId)}
            />
            <label htmlFor={each.salaryRangeId} className="check-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  const renderLocations = () => (
    <div className="location-container">
      <h1 className="location-heading">Location</h1>
      <ul className="location-list-container">
        {locationsList.map(each => (
          <li key={each.locationId} className="location-item">
            <input
              type="checkbox"
              id={each.locationId}
              value={each.locationId}
              onChange={e => changeLocation(e.target.value)}
            />
            <label htmlFor={each.locationId} className="check-label">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="filters-group-container">
      {renderSearchInput()}
      <ProfileDetails />
      <hr className="horizontal-line" />
      {renderEmploymentTypes()}
      <hr className="horizontal-line" />
      {renderSalaryRange()}
      <hr className="horizontal-line" />
      {renderLocations()}
    </div>
  )
}

export default FiltersGroup
