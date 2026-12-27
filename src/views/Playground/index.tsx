import { Select } from '@components/Select'
import { Timer } from '@components/Timer'
import { buttonGroup } from '@styles/button'
import { objectKeys } from '@utils/object'
import { SubmitEvent, useState } from 'react'

import { ironCardioTwentyFive } from './workouts/ironCardioTwentyFive'
import { allAboutBTabatas } from './workouts/allAboutBTabatas'
import { bringOnTheBurpeesTabatas } from './workouts/bringOnTheBurpeesTabatas'
import { emomB } from './workouts/emomB'
// import { cardioCoreCraze } from './workouts/cardioCoreCraze'
// import { championsCircuit } from './workouts/championsCircuit'
// import { crazyCardioCircuits } from './workouts/crazyCardioCircuits'
import { everyMinuteCounts } from './workouts/everyMinuteCounts'
import { feelTheBurn } from './workouts/feelTheBurn'
import { flexFriday } from './workouts/flexFriday'
import { forTheLoveOfTabatas } from './workouts/forTheLoveOfTabatas'
import { fridayFightNight } from './workouts/fridayFightNight'
import { fullMoonMadness } from './workouts/fullMoonMadness'
import { generatePower } from './workouts/generatePower'
import { goGoCardio } from './workouts/goGoCardio'
import { harvestHustle } from './workouts/harvestHustle'
import { heavyRopeFlex } from './workouts/heavyRopeFlex'
import { heavyRopesAndCoreStrength } from './workouts/heavyRopesAndCoreStrength'
import { hopItLikeItsHot } from './workouts/hopItLikeItsHot'
import { hoppingForHeartHealth } from './workouts/hoppingForHeartHealth'
import { intense } from './workouts/intense'
import { ironCardioTwenty } from './workouts/ironCardioTwenty'
import { jingleJumpLegBlitz } from './workouts/jingleJumpLegBlitz'
import { jumpAndPlankTabatas } from './workouts/jumpAndPlankTabatas'
import { justAMinute } from './workouts/justAMinute'
import { lilacAndLeaps } from './workouts/lilacAndLeaps'
import { livelyLeaps } from './workouts/livelyLeaps'
import { marchStrongTabatas } from './workouts/marchStrongTabatas'
import { mayTheFourth } from './workouts/mayTheFourth'
import { muscleUpMonday } from './workouts/muscleUpMonday'
import { physEdClass } from './workouts/physEdClass'
import { planksgivingParty } from './workouts/planksgivingParty'
import { pumpUpJumpUpTabatas } from './workouts/pumpUpJumpUpTabatas'
import { smokingHotHiit } from './workouts/smokingHotHiit'
// import { summerGlowGrinder } from './workouts/summerGlowGrinder'
import { sunshineStrength } from './workouts/sunshineStrength'
import { sweatingInTheSun } from './workouts/sweatingInTheSun'
import { tabataDrillsForDubs } from './workouts/tabataDrillsForDubs'
import { tgu } from './workouts/tgu'
import { turnUpTheHeat } from './workouts/turnUpTheHeat'
import { turningLeavesTabata } from './workouts/turningLeavesTabata'
import { weeksEndHiit } from './workouts/weeksEndHiit'
import { winningWednesday } from './workouts/winningWednesday'

const workoutsLookup = {
  ['Iron Cardio 20']: {
    workout: ironCardioTwenty,
    duration: '20min',
    set: 'KB',
  },
  ['Iron Cardio 25']: {
    workout: ironCardioTwentyFive,
    duration: '25min',
    set: 'KB',
  },
  ['EMOM B']: {
    workout: emomB,
    duration: '12min',
    set: 'Resistance bands',
  },
  ['TGU']: {
    workout: tgu,
    duration: '10min',
    set: 'KB',
  },
  ['Smoking Hot Hiit']: {
    workout: smokingHotHiit,
    duration: '12min',
    set: 'lean',
  },
  ['Bring On The Burpees Tabatas']: {
    workout: bringOnTheBurpeesTabatas,
    duration: '14min',
    set: 'lean',
  },
  ['For The Love Of Tabatas']: {
    workout: forTheLoveOfTabatas,
    duration: '14min',
    set: 'lean',
  },
  ['Tabata Drills For Dubs']: {
    workout: tabataDrillsForDubs,
    duration: '14min',
    set: 'lean',
  },
  ['Sweating In The Sun']: {
    workout: sweatingInTheSun,
    duration: '17min',
    set: 'lean',
  },
  ['Go Go Cardio']: { workout: goGoCardio, duration: '20min', set: 'lean' },
  ["Hop It Like It's Hot"]: { workout: hopItLikeItsHot, duration: '24min', set: 'lean' },
  ['Intense']: { workout: intense, duration: '27min', set: 'lean' },
  ['Just A Minute']: { workout: justAMinute, duration: '28min', set: 'lean' },
  ['Lively Leaps']: { workout: livelyLeaps, duration: '28min', set: 'lean' },
  ["Week's End Hiit"]: { workout: weeksEndHiit, duration: '29min', set: 'lean' },
  ['Feel the Burn']: {
    workout: feelTheBurn,
    duration: '31min',
    set: 'lean',
  },
  ['Hopping For Heart Health']: {
    workout: hoppingForHeartHealth,
    duration: '32min',
    set: 'lean',
  },

  ['Friday Fight Night']: {
    workout: fridayFightNight,
    duration: '33min',
    set: 'lean',
  },
  ['Lilac & Leaps']: {
    workout: lilacAndLeaps,
    duration: '33min',
    set: 'lean',
  },
  ['Harvest Hustle']: {
    workout: harvestHustle,
    duration: '35min',
    set: 'lean',
  },

  ['Turn Up The Heat']: {
    workout: turnUpTheHeat,
    duration: '38min',
    set: 'lean',
  },

  // strong
  ['All About B Tabatas']: {
    workout: allAboutBTabatas,
    duration: '14min',
    set: 'strong',
  },
  ['March Strong Tabatas']: {
    workout: marchStrongTabatas,
    duration: '14min',
    set: 'strong',
  },
  ['Pump Up Jump Up Tabatas']: {
    workout: pumpUpJumpUpTabatas,
    duration: '14min',
    set: 'strong',
  },
  ['Turning Leaves Tabata']: {
    workout: turningLeavesTabata,
    duration: '14min',
    set: 'strong',
  },
  ['Jingle Jump Leg Blitz']: {
    workout: jingleJumpLegBlitz,
    duration: '16min',
    set: 'strong',
  },
  ['Heavy Ropes & Core Strength']: {
    workout: heavyRopesAndCoreStrength,
    duration: '18min',
    set: 'strong',
  },
  ['Jump & Plank Tabatas']: {
    workout: jumpAndPlankTabatas,
    duration: '19min',
    set: 'strong',
  },
  ['Winning Wednesday']: { workout: winningWednesday, duration: '20min', set: 'strong' },
  ['Generate Power']: { workout: generatePower, duration: '22min', set: 'strong' },
  ['Full Moon Madness']: { workout: fullMoonMadness, duration: '23min', set: 'strong' },
  ['Heavy Rope Flex']: { workout: heavyRopeFlex, duration: '24min', set: 'strong - KB' },
  ['Muscle Up Monday']: { workout: muscleUpMonday, duration: '28min', set: 'strong' },
  ['Every Minute Counts']: {
    workout: everyMinuteCounts,
    duration: '29min',
    set: 'strong',
  },
  ['Planksgiving Party']: {
    workout: planksgivingParty,
    duration: '29min',
    set: 'strong',
  },
  ['Flex Friday']: {
    workout: flexFriday,
    duration: '30min',
    set: 'strong',
  },
  ['May The Fourth']: {
    workout: mayTheFourth,
    duration: '31min',
    set: 'strong - KB',
  },
  ['Phys Ed Class']: {
    workout: physEdClass,
    duration: '33min',
    set: 'strong',
  },
  ['Sunshine Strength']: {
    workout: sunshineStrength,
    duration: '49min',
    set: 'strong',
  },

  // mixed
  // ['Crazy Cardio Circuits']: {
  //   workout: crazyCardioCircuits,
  //   duration: '25min',
  //   set: 'mixed',
  // },
  // ['Champions Circuit']: { workout: championsCircuit, duration: '26min', set: 'mixed' },
  // ['Cardio Core Craze']: { workout: cardioCoreCraze, duration: '27min', set: 'mixed' },
  // ['Summer Glow Grinder']: {
  //   workout: summerGlowGrinder,
  //   duration: '28min',
  //   set: 'mixed',
  // },
}

type WorkoutKey = keyof typeof workoutsLookup

const selectData: { label: string; value: WorkoutKey }[] = objectKeys(workoutsLookup).map(
  workoutLabel => ({
    label: `${workoutLabel} - ${workoutsLookup[workoutLabel].duration} - ${workoutsLookup[workoutLabel].set}`,
    value: workoutLabel,
  })
)

function Playground() {
  const [selectedWorkout, setSelectedWorkout] = useState<WorkoutKey>()
  const [step, setStep] = useState<'selection' | 'workout'>('selection')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setStep('workout')
  }

  const getContent = () => {
    switch (true) {
      case step === 'selection':
        return (
          <div className="grid min-h-dvh place-items-center">
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-y-4">
                <Select
                  name="workout"
                  label="Select a workout:"
                  onValueChange={setSelectedWorkout}
                  data={selectData}
                />
                <button
                  disabled={!selectedWorkout}
                  className={buttonGroup({ part: 'middle' })}
                  type="submit"
                >
                  let's go
                </button>
              </div>
            </form>
          </div>
        )

      case step === 'workout' && !!selectedWorkout:
        return (
          <div className="flex flex-col gap-y-10 px-2 py-8">
            <Timer workout={workoutsLookup[selectedWorkout].workout} />
          </div>
        )

      default:
        return null
    }
  }

  return <div className="min-h-dvh dark:bg-gray-900 dark:text-white">{getContent()}</div>
}

export { Playground }
