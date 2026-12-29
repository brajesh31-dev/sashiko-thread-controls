# Native API pattern

All exact controls use `value` as an object. With an element named "sample" inside a native form, FormData contains the canonical JSON string. Do not interpret formatted text output as full precision state. User actions emit native composed bubbling input/change with no fabricated `detail`. Listen to both if live preview and committed state are needed; reading current element value is canonical. Programmatic valid assignment is silent. Reset follows the form's native reset callback; disabled fieldsets call formDisabledCallback. Independent instances maintain private state. 
 
| Native tag | Canonical value | Derived contract |
| --- | --- | --- |
| sashiko-running-stitch-seam | length, gap | coverage |
| sashiko-pleat-fold-rack | count, depth | remaining, takeUp |
| sashiko-weave-interlacer | pattern, phase | matrix |
| sashiko-button-spacing-placket | count, inset | spacing, positions |
| sashiko-embroidery-hoop-path | path, closed | points, pathLength, appendEyelet, undo |
| sashiko-spool-winder | turns | fullLayers, remainder |

| sashiko-motif-phase-register | phase | alignmentDelta, distance |
| sashiko-hem-allowance-profile | depths, selected | removedArea, retainedArea |
| sashiko-thread-color-splice | segments, selected | boundaries, canUndo, splitSelected, mergeNext, recolorSelected, undoSplice |
| sashiko-notch-register-strips | offset, tolerance | matchingNotches |
| sashiko-miter-border-sampler | inset, corner | innerArea, borderArea |
| sashiko-thread-ply-twist | turns, phase, direction | crossingPositions |

| sashiko-chart-reading-shuttle | mode, index | coordinate, traversal |
| sashiko-darning-patch-planner | anchors, draft | coverageCounts, repairedCount, overlapCount, placePatch, removeLastPatch |
| sashiko-motif-legend-key | mapping, selected | glyphChart, glyphCounts |
| sashiko-selvedge-sampling-rail | step, offset, selected | sampledIndices, selectedIndex |
| sashiko-nested-stitch-expansion-card | first, second, outer | blockLength, expanded |
| sashiko-colorwork-float-inspector | cells, axis, line, threshold | lineCells, runs, longestRun, longestTies, flaggedRuns, toggleCell |

| sashiko-corner-stitch-register | horizontal, vertical, index | perimeterPoints, selectedPoint |
| sashiko-patch-edge-match-tray | turns, selected | edgeSignatures, seams, matchCount |
| sashiko-block-majority-proof | cells, tie, block | blocks, outputGrid, tieCount |
| sashiko-parity-chart-proof | cells | rowParity, columnParity, oddRows, oddColumns, candidate, toggleCell |
| sashiko-motif-period-finder | cells | period, repeats, groups, toggleCell |
| sashiko-defect-region-inspector | cells, selected | regions, largestSize, largestTies, selectedRegion, toggleCell |

| sashiko-stitch-legend-cascade | tones, selected | resolvedTones, originLevel, effectiveTone, clearOverride |
| sashiko-window-census-ribbon | cells, width, start | windowCounts, count, proportion, maxCount, maxStarts |
| sashiko-seam-dependency-tickets | completed, selected | ticketStates, readyTickets, completeSelected, revokeSelected |
| sashiko-cross-stitch-pair-ledger | cells, diagonal, selected | emptyCount, singleCount, crossCount, toggleDiagonal |
| sashiko-motif-permutation-rank | order, selected | rank, seekRank, swapSelected |
| sashiko-nearest-mark-field | cells, selected, mode | minimumDistance, nearestCells, toggleMark |

| sashiko-patch-boundary-register | cells | area, boundaryEdges, perimeter, toggleCell |
| sashiko-spool-suffix-reservations | capacities, requests, selected | suffixSlack, feasible, minimumSlack, constrainedSuffixes, unmetBySlot, totalUnmet |
| sashiko-motif-rotation-canonicalizer | tokens, offset, selected | rotations, canonicalRotation, canonicalOffsets, selectedRotation, isCanonical |
| sashiko-stitch-orbit-partition | cells, turn, selected, mode | orbits, selectedOrbit, uniformCount, toggleTone |
| sashiko-palette-graduated-threshold-tray | low, high, selected | samples, classes, classCounts, selectedClass |
| sashiko-fiber-allocation-exchange | bins, source, destination, amount | total, canTransfer, canUndo, lastResult, transferSelected, undoTransfer |

| sashiko-patch-hole-census | cells, selected, mode | outsideCells, holes, holeCount, holeArea, selectedRegion, toggleCell |
| sashiko-palette-cumulative-remap | counts, selected | totalPopulation, cumulativeCounts, mappedLevels, selectedLevel |
| sashiko-loom-pair-matching | cells | assignment, pairs, matchingSize, toggleEdge |
| sashiko-spool-deficit-waterfall | initial, increments, selected | prefixIncrements, levels, minimumInitial, shortfall, firstDeficit, recoveredLevels |
| sashiko-needle-transition-tally | tokens, selected, from, to | transitionMatrix, matchingSteps, selectedCount |
| sashiko-fiber-coupon-ledger | weights, enabled, selected, target, witness | distribution, witnesses, witnessCount, selectedWitness |

Each property range/reset and exact algorithm is documented in [Folio A](FOLIO-A.md), [Folio B](FOLIO-B.md), [Folio C](FOLIO-C.md), [Folio D](FOLIO-D.md), [Folio E](FOLIO-E.md), [Folio F](FOLIO-F.md), [Folio G](FOLIO-G.md) and each component guide. For TypeScript use the matching type-only declaration in the private development source. Native Element.matches stays intact; no shadow property collision.

No control executes a supplied string, submits a real form, or accesses remote services. Derived state arrays are defensive snapshots or newly computed arrays. A user-visible output may be rounded while canonical numeric values remain exact. The host should keep its own authoritative data model, form action and accessibility labels consistent with its application.

Native DOM method boundary: `append(...nodes)` remains the inherited HTMLElement method, for adding light-DOM Nodes or strings. `appendEyelet(i)` is the distinct numbered-eyelet action; native child insertion never mutates the path value. The native browser and strict TypeScript fixtures check this interface.
