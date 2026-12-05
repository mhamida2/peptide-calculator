
import { useState } from 'react'
import './App.css'

function App() {
  const [mass, setMass] = useState('')
  const [volume, setVolume] = useState('')
  const [dose, setDose] = useState('')
  const [error, setError] = useState('')

  const [result, setResult] = useState<{
    concentration: number
    liquidVolume: number
    units: number
  } | null>(null)

  function calculate() {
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
      setResult(null)
      return
    }

    const concentration = massValue / volumeValue
    const doseMg = doseValue / 1000
    const liquidVolume = doseMg / concentration
    const units = liquidVolume * 100

    if (
      !Number.isFinite(concentration) ||
      !Number.isFinite(liquidVolume) ||
      !Number.isFinite(units) ||
      concentration <= 0 ||
      liquidVolume <= 0 ||
      units <= 0 ||
      doseMg > massValue
    ) {
      setError('Requested amount or calculation is out of range.')
      setResult(null)
      return
    }

    setResult({
      concentration,
      liquidVolume,
      units
    })

    setError('')
  }

  return (
    <main className="calculator">
      <h1>Peptide Calculator</h1>

      <p>Calculate concentration and unit conversions.</p>

      <section className="calculator-card">
        <h2>Calculator</h2>

        <label htmlFor="mass">
          Peptide Amount (mg)
        </label>

        <input
          id="mass"
          type="number"
          placeholder="Enter amount"
          value={mass}
          onChange={(e) => {
            setMass(e.target.value)
            setResult(null)
            setError('')
          }}
        />

        <label htmlFor="volume">
          Final Solution Volume (mL)
        </label>

        <input
          id="volume"
          type="number"
          placeholder="Enter volume"
          value={volume}
          onChange={(e) => {
            setVolume(e.target.value)
            setResult(null)
            setError('')
          }}
        />

        <label htmlFor="dose">
          Requested Amount (mcg)
        </label>

        <input
          id="dose"
          type="number"
          placeholder="Enter amount"
          value={dose}
          onChange={(e) => {
            setDose(e.target.value)
            setResult(null)
            setError('')
          }}
        />

        <button type="button" onClick={calculate}>
          Calculate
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

            <small>
              Displayed values may be approximate.
            </small>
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
