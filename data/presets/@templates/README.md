# About `@templates`

Presets in `@templates` are a convention for a _virtual_ presets that are only used from inside other presets.

The only properties that really matter for these special presets are `fields`, `moreFields` and `related.expectedVertices`.

All other properties can be copied from existing template presets and ignored. They are default values that are meant to match all cases where they might be referenced.

## How to use

Inside another preset, reference the template – or any other preset - like `"{@templates/internet_access}"` in `fields` or  `moreFields`. This will "copy" all the listed fields from the file `data/presets/@templates/internet_access.json`.

You can only "copy" (template) `fields` to (preset) `fields` and (template) `moreFields` to (preset) `moreFields`.

Templates in `@templates/vertices` hold only lists of vertex presets. Reference them like `"{@templates/vertices/kerb}"` in `related.expectedVertices`. The order of entries is kept and duplicates are removed. Generic presets such as `barrier` should be added directly after the template references of a giveen kind.
Such templates are useful as otherwise inheriting entire lists from different sources would leave different groups such as `barrier` and `traffic_calming` mixed.
