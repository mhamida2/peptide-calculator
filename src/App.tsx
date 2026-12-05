
import { useState } from 'react'
import './App.css'

type Result = {
  concentration: number
  liquidVolume: number
  units: number
  amountMg: number
}

function App() {
  const [mass, setMass] = useState('')
  const [volume, setVolume] = useState('')
  const [dose, setDose] = useState('')
  const [capacity, setCapacity] = useState(1)
  const [unit, setUnit] = useState<'mg' | 'mcg'>('mcg')
  const [mode, setMode] = useState<'forward' | 'reverse'>('forward')
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState('')

  function clearResults() {
    setResult(null)
    setError('')
  }

  function calculate() {
    clearResults()

    const massValue = Number(mass)
    const volumeValue = Number(volume)
    const doseValue = Number(dose)

    if (
      !Number.isFinite(massValue) ||
      !Number.isFinite(volumeValue) ||
      !Number.isFinite(doseValue) ||
      massValue <= 0 ||
      volumeValue <= 0 ||
      doseValue <= 0
    ) {
      setError('Please enter valid positive values.')
      return
    }

    const concentration = massValue / volumeValue

    let amountMg: number
    let liquidVolume: number
    let units: number

    if (mode === 'forward') {
      amountMg = unit === 'mcg' ? doseValue / 1000 : doseValue
      liquidVolume = amountMg / concentration
      units = liquidVolume * 100
    } else {
      units = doseValue
      liquidVolume = units / 100
      amountMg = liquidVolume * concentration
    }

    if (
      [concentration, amountMg, liquidVolume, units].some(
        (value) => !Number.isFinite(value) || value <= 0
      )
    ) {
      setError('Calculation is out of range.')
      return
    }

    if (liquidVolume > volumeValue) {
      setError('Requested volume exceeds available solution.')
      return
    }

    if (liquidVolume > capacity) {
      setError('Calculated volume exceeds selected syringe capacity.')
      return
    }

    setResult({
      concentration,
      liquidVolume,
      units,
      amountMg
    })
  }

  function changeUnit(newUnit: 'mg' | 'mcg') {
    if (newUnit === unit) return

    const value = Number(dose)

    if (mode === 'forward' && dose !== '' && Number.isFinite(value)) {
      setDose(
        String(newUnit === 'mg' ? value / 1000 : value * 1000)
      )
    }

    setUnit(newUnit)
    clearResults()
  }

  function reset() {
    setMass('')
    setVolume('')
    setDose('')
    setCapacity(1)
    setUnit('mcg')
    setMode('forward')
    clearResults()
  }

  return (
    <main className="calculator">
      <h1>Peptide Calculator</h1>
      <p>Calculate concentration and unit conversions.</p>

      <section className="calculator-card">
        <h2>Calculator</h2>

        <label htmlFor="capacity">U-100 Syringe Capacity</label>

        <select
          id="capacity"
          value={capacity}
          onChange={(e) => {
            setCapacity(Number(e.target.value))
            clearResults()
          }}
        >
          <option value={0.3}>0.3 mL — 30 units</option>
          <option value={0.5}>0.5 mL — 50 units</option>
          <option value={1}>1 mL — 100 units</option>
        </select>

        <label htmlFor="mode">Conversion Mode</label>

        <select
          id="mode"
          value={mode}
          onChange={(e) => {
            setMode(e.target.value as 'forward' | 'reverse')
            setDose('')
            clearResults()
          }}
        >
          <option value="forward">Amount to Units</option>
          <option value="reverse">Units to Amount</option>
        </select>

        <label htmlFor="mass">Peptide Amount (mg)</label>

        <input
          id="mass"
          type="number"
          placeholder="Enter amount"
          value={mass}
          onChange={(e) => {
            setMass(e.target.value)
            clearResults()
          }}
        />

        <label htmlFor="volume">Final Solution Volume (mL)</label>

        <input
          id="volume"
          type="number"
          placeholder="Enter volume"
          value={volume}
          onChange={(e) => {
            setVolume(e.target.value)
            clearResults()
          }}
        />

        <label htmlFor="unit">Mass Unit</label>

        <select
          id="unit"
          value={unit}
          onChange={(e) => changeUnit(e.target.value as 'mg' | 'mcg')}
        >
          <option value="mcg">Micrograms (mcg)</option>
          <option value="mg">Milligrams (mg)</option>
        </select>

        <label htmlFor="dose">
          {mode === 'forward'
            ? `Requested Amount (${unit})`
            : 'U-100 Scale Units'}
        </label>

        <input
          id="dose"
          type="number"
          placeholder="Enter amount"
          value={dose}
          onChange={(e) => {
            setDose(e.target.value)
            clearResults()
          }}
        />

        <button type="button" onClick={calculate}>
          Calculate
        </button>

        <button
          type="button"
          className="reset-button"
          onClick={reset}
        >
          Reset
        </button>
      </section>

      <section className="results">
        <h2>Results</h2>

        {error && (
          <p role="alert" style={{ color: '#ef4444' }}>
            {error}
          </p>
        )}

        {result !== null ? (
          <>
            <p>
              Concentration: {result.concentration.toFixed(6)} mg/mL
            </p>

            <p>
              Liquid Volume: {result.liquidVolume.toFixed(6)} mL
            </p>

            <p>
              U-100 Scale: {result.units.toFixed(6)} units
            </p>

            <p>
              Amount:{' '}
              {unit === 'mcg'
                ? (result.amountMg * 1000).toFixed(6)
                : result.amountMg.toFixed(6)}{' '}
              {unit}
            </p>

            <small>Displayed values may be approximate.</small>
          </>
        ) : (
          !error && <p>Results will appear here.</p>
        )}
      </section>

      <small>
        Educational calculation prototype only.
        Not a dosing recommendation or injection guide.
      </small>
    </main>
  )
}

export default App
