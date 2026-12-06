# Compose without Material

Load this when the project depends on `compose.foundation` and not on Material — check
`gradle/libs.versions.toml` or the module's `build.gradle.kts` before anything else. It
**overrides** `references/compose.md` and any Material advice elsewhere in this skill.

Versions below were read on `androidx-main` on 2026-11-01, against Compose Multiplatform 1.12.2.
Read the project's own versions first; where the compiler disagrees with this file, the compiler is
right and the finding is a line to correct here.

## Overrides to `compose.md`

| `compose.md` says | Here |
|---|---|
| Read `MaterialTheme.motionScheme` | Unavailable. Define springs once in `Theme.kt` at first need (none exists yet). Start from the table in `compose.md` §2: spatial for position and size, effects for colour and alpha |
| Read `ANIMATOR_DURATION_SCALE` yourself | `WindowRecomposer.android.kt` reads it and feeds `MotionDurationScale`, so suspend animations follow it. Fling reportedly does not (secondary source). Branch by hand only to remove a decorative animation |
| Velocity, decay, nested scroll, `anchoredDraggable`: `Not verified` | See below. The velocity unit stays `Not verified`: measure it |

## APIs

| Need | Name |
|---|---|
| Finger velocity | `androidx.compose.ui.input.pointer.util.VelocityTracker`: `addPosition(timeMillis, Offset)`, `calculateVelocity()` |
| Deceleration | `exponentialDecay()`, `DecayAnimationSpec.calculateTargetValue(initial, velocity)` (`animation.core`); `splineBasedDecay(density)` (`androidx.compose.animation`) |
| Coordinating with a parent | `NestedScrollConnection`: `onPreScroll`, `onPostScroll`, `onPreFling`, `onPostFling` |
| Snapping drag | `Modifier.anchoredDraggable`, `AnchoredDraggableState`, `DraggableAnchors` (`foundation.gestures`). Configure on the modifier: those state parameters are deprecated |
| Grid to detail | `SharedTransitionLayout`: stable on androidx-main, CMP 1.12 status `Not verified` |
| Predictive back | `NavigationBackHandler` + `rememberNavigationEventState` (`navigationevent-compose`) replace `PredictiveBackHandler` since CMP 1.10. Check the artifact version before adding it |
| Video | `player.VideoSurface` in common code. Media3 `PlayerSurface` is Android-only and `@UnstableApi`: the Android module only |

No official recipe found for drag-to-select or pinch-to-resize a grid: start from
`LazyGridState.layoutInfo` for hit-testing and validate on hardware.

## Touch feedback

`clickable` without `indication` uses `LocalIndication`, whose default is a debug indication, not
nothing. Choose explicitly:

- per component: `MutableInteractionSource`, `collectIsPressedAsState`, a pressed background from
  the project's palette, `indication = null`;
- or, once that repeats in three places, one `IndicationNodeFactory` provided through
  `LocalIndication` in the project's theme. `rememberUpdatedInstance` is deprecated at error level.

## Haptics

`LocalHapticFeedback`. Common types read: `Confirm`, `Reject`, `ToggleOn`, `ToggleOff`, `SegmentTick`,
`SegmentFrequentTick`, `GestureThresholdActivate`, `GestureEnd`, `LongPress`. The compiler settles
what the project's version exposes; the device settles how each one feels.

| Moment | Type |
|---|---|
| A press is held and something starts | `LongPress` |
| On / off, kept / discarded | `ToggleOn` / `ToggleOff` |
| A value crosses a step while a finger drags | `SegmentFrequentTick`, only if pleasant on hardware |
| An action refused | `Reject` |
| An action committed | `Confirm` |

Never per frame of continuous movement, never alone: a visual change always comes with it. Pick the
strength by how often the moment happens — the lightest type for something tapped repeatedly, a
stronger one for a change of place or a commitment. Many users have haptics off system-wide and
most Android hardware is coarse, so the visual change carries the meaning on its own.

## Traps

- `detectTapGestures` with `onDoubleTap` delays `onTap` by the double-tap timeout. Measure that
  delay on hardware before adding a second gesture to a component that is tapped often.
- Two gesture detectors on one component need two `pointerInput` blocks.
- Inside a list or grid item, read an animated index or offset inside `offset { }`, never in the
  composable's body: that is the hottest path in the tree.
