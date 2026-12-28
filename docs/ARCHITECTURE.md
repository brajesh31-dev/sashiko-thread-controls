# Architecture and state ownership

Every control is one standalone native ES module and its original encoded WebP images or separately tracked lossless runtime-size derivatives. Register once with an independent custom-element tag in [catalogue](../catalog-a.js). The instance owns private state, shadow root, native form internals and lifecycle. There is no framework, runtime dependency, remote fetch, external service, global store or cross-instance state.

```mermaid
flowchart TD
  Gallery[Gallery metadata] --> Module[One original module per control]
  Module --> Shadow[Shadow DOM and native inputs]
  Shadow --> Value[Canonical bounded value]
  Value --> Derived[Pure actual model]
  Derived --> Paint[Physical layers and exact readout]
  Value --> Form[ElementInternals form value]
  Shadow --> Event[Native composed user events]
  Fieldset[Native disabled callback] --> Shadow
  Reset[Form reset callback] --> Value
```

## Integration boundary

The gallery loads each original module by exact catalogue path. Standalone demo registers one module, adds a named instance inside a form and displays actual FormData JSON. The source-only declaration describes native element properties and methods; it does not promise registry installation. [API and usage](FOLIO-A.md) enumerate exact contracts.

## Domain and errors

Native input values convert to bounded integers or enums as specified per instrument; invalid programmatic values are ignored or clamped, not trusted markup. No control creates HTML from user-provided text or accepts a remote URL. The SVG hoop polyline derives from eight fixed coordinates and permitted path IDs. Form values are canonical JSON, while displayed fractional results may be rounded. Native browser verification checks a disabled companion and native Element.matches to avoid inherited property collisions.

## Source and metadata

[Original art generation record](../provenance/folio-a/GENERATION.md) and [lineage](../provenance/folio-a/lineage.json) record accepted source hashes and actual RGBA crops; [runtime derivatives](../provenance/folio-a/runtime-lineage.json) preserve separately measured display fidelity. Catalog, sitemap, standalone route and private exports are checked against the actual count. The 240 target is fixed, not a live count.
