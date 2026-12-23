# What's New

Thanks to all our contributors, users, and the many people that are making the iD-tagging-schema great! :heart:


_Breaking developer changes, which may affect downstream projects or sites that consume iD-tagging-schema, are marked with a_ :warning:

<!--
# A.B.C
##### YYYY-MMM-DD

#### :mega: Release Highlights
#### New Presets
#### Changed Presets
#### New and Changed Fields
#### Regional Presets and Fields
#### Deprecated Tags
#### Bugfixes
#### Documentation and Other Changes

[#xxxx]: https://github.com/openstreetmap/id-tagging-schema/issues/xxxx
[#xxxx]: https://github.com/openstreetmap/id-tagging-schema/pull/xxxx
[@xxxx]: https://github.com/xxxx
-->

# [7.4.0](https://github.com/openstreetmap/id-tagging-schema/releases/tag/v7.4.0)
##### 2026-Dec-09

#### Significant Changes

* expectedVertices: barriers on barriers and related (#3292, thanks @matkoniecz)
* expectedVertices for aeroways (#3284, thanks @matkoniecz)
* expectedVertices for some railway lines (#3286, thanks @matkoniecz)
* Add relation definitions for routes \& public\_transport (#2926, thanks @k-yle)

#### Changes to the Schema for Defining Presets

* Refactor field groups in json schema (#3153, thanks @matkoniecz)
* List field types rather than relying on overly tricky negation (#3140, thanks @matkoniecz)
* Do not allow useless deprecation rule adding tags everywhere (#3136, thanks @matkoniecz)
* Mandate proper pattern for `iconsCrossReference` fields (#3141, thanks @matkoniecz)
* Support references in `string.options.*.title` (#2920, thanks @k-yle)

#### New Presets

* New presets for playground equipment (#1916, thanks @cuatim)
* Add `railway=stop` preset (#3100, thanks @Geo-2695)
* Add `power=terminal` preset (#1637, thanks @nlehuby)

#### New and Changed Fields

* Mark `capacity:persons` field as integer (#3310, thanks @matkoniecz)
* add translatable strings to relation sub-type (#3283, thanks @k-yle)
* Add `kids_area` (play area/corner) fields (#3077, thanks @hjacobs)
* add roof:shape=many as value (#2907, thanks @matkoniecz)
* Add street\_vendor field (#3023, thanks @codeinabox)
* List known `fitness_station=` options for that field, showing them using translatable labels (#3220, thanks @matkoniecz)
* Add `construction=busway` support in `highway=construction` (#3214, thanks @matkoniecz)
* List known `water=` options for that field, showing them using translatable labels (#3216, thanks @matkoniecz)
* List known `tourism=` options for that field, showing them using translatable labels (#3212, thanks @matkoniecz)
* List known `landuse=` options for that field, showing them using translatable labels (#3213, thanks @matkoniecz)
* Remove extra placeholders that may be generated automatically (#3172, thanks @fibonacci-matrix)
* number of people per carriage is an integer (#3206, thanks @matkoniecz)
* put major values first in construction field for roads (#3087, thanks @matkoniecz)
* Add wheelchair description field (#3122, thanks @SaifuddinM23)
* `expected_rwn_route_relations` must be an integer (#3198, thanks @matkoniecz)
* Number of hoops on a basketball court must be an integer (#3197, thanks @matkoniecz)
* How many tents may be placed on a campsite or pitch is integer (#3196, thanks @matkoniecz)
* Reuse translations for `house` combo (#2915, thanks @fibonacci-matrix)
* Add region-limited fee and reservation fields to `shelter_type=lean_to` (#3125, thanks @DhairyasheelS)
* Do not override reference to `golf=tee` in tee field (#3128, thanks @matkoniecz)
* Add `name` as a search term of the inscription field (#3152, thanks @tyrasd)
* Add translatable options to `place=` dropdown. (#3053, thanks @matkoniecz)
* Add `hazard=damaged_road` value to hazard field (#3057, thanks @matkoniecz)
* Add translated strings and icons to `advertising=` dropdown. (#3061, thanks @matkoniecz)
* Remove taginfo suggestions from `dock` key (#3062, thanks @matkoniecz)

#### Changed Presets

* Omit religion=none from suggested options of religion field for places of worship (#3307, thanks @matkoniecz)
* telescope.json can reference telescope page (#3309, thanks @matkoniecz)
* expectedVertices: barriers on barriers and related (#3292, thanks @matkoniecz)
* expectedVertices for aeroways (#3284, thanks @matkoniecz)
* expectedVertices for some railway lines (#3286, thanks @matkoniecz)
* Add relation definitions for routes \& public\_transport (#2926, thanks @k-yle)
* Record expectedVertices for intermittent stream and canal lock, add bikeway term (#3279, thanks @kailash71869-code)
* `opening` width cannot be negative (#3278, thanks @matkoniecz)
* add expectedVertices for golfy lines (#3269, thanks @matkoniecz)
* mixed expectedVertices info (#3270, thanks @matkoniecz)
* note that expected\_rwn\_route\_relations cannot be negative (#3272, thanks @matkoniecz)
* mark expected\_rcn\_route\_relations as non-negative integer (#3273, thanks @matkoniecz)
* record some additional expected vertices for waterways. (#3275, thanks @matkoniecz)
* add "shoes" term to `shop=shoes` (#3256, thanks @matkoniecz)
* prefer inscription= over label= for manholes (#3258, thanks @matkoniecz)
* Unify the geometries of the two railway halt presets - stop allowing area for `railway=halt` (#2996, thanks @Geo-2695)
* Add fish and chips search term to fast food preset (#3252, thanks @SaifuddinM23)
* Use unique icon for `amenity=bureau_de_change` (#3231, thanks @fibonacci-matrix)
* add `count` to `moreFields` of `amenity=waste disposal` (#3259, thanks @Dimitar5555)
* Use "dove" icon from Pinhead, replacing broken Font Awesome icon (#3253, thanks @fibonacci-matrix)
* Use unique icon for fish \& chips fast foods (#3230, thanks @fibonacci-matrix)
* Use unique icon for vehicle inspections (#3245, thanks @fibonacci-matrix)
* Use paint roller icon from Pinhead, replacing icon with broken `viewBox` (#3247, thanks @fibonacci-matrix)
* Reuse translations for `building_area` field (#3246, thanks @fibonacci-matrix)
* Reuse building type translations (#3228, thanks @FloEdelmann)
* Compass rose icon (#3226, thanks @fibonacci-matrix)
* Use more appropriate icon for go kart facilities (#3224, thanks @fibonacci-matrix)
* Add `street_vendor` field to Marketplace preset (#3221, thanks @tyrasd)
* Use Star of Life instead of the cross as the ambulance symbol (#3202, thanks @fibonacci-matrix)
* make description of shared\_lane more accurate (#3188, thanks @matkoniecz)
* change office=telecommunication icon to suitcase with phone (#3064, thanks @Dimitar5555)
* Use different icons for `shop=bakery` and `shop=pastry` - with a cupcake icon from Carto (via Pinhead) for pastry shop (#3142, thanks @fibonacci-matrix)
* Use hot dog icon from Pinhead (#3175, thanks @fibonacci-matrix)
* Fix inheritance of fields for mangroves (#3165, thanks @matkoniecz)
* Use dedicated symbolic icon for advertising agency  (from Pinhead, thanks to quincylvania) (#3179, thanks @matkoniecz)
* remove access= field from generic advertising, add it as a field for `advertising=board` (#3168, thanks @matkoniecz)
* Do not suppress `operator=` and `colour=` for `route=detour` (#3170, thanks @matkoniecz)
* Move `access=` field to be hidden by default on `barrier=stile`, as tagging access at stile objects is dubious at best (#3156, thanks @matkoniecz)
* Use "venus" icon from Pinhead for gynaecologists, fixes regression in the Font Awesome 6 → 7 upgrade (#3195, thanks @fibonacci-matrix)
* Use jar icon from Pinhead (Carto) for `shop=deli` (#3187, thanks @fibonacci-matrix)
* Use icons from Carto for `castle_type=palace`, `castle_type=stately` (#3190, thanks @fibonacci-matrix)
* Also update previously modified icons in the `shop` field (#3184, thanks @fibonacci-matrix)
* Use a patterned ticket icon for lottery shops, workaround for regression in the Font Awesome 6 → 7 upgrade (#3183, thanks @fibonacci-matrix)
* Use badminton icon from Pinhead (#3176, thanks @fibonacci-matrix)
* Use a patterned ticket icon, workaround for regression in the Font Awesome 6 → 7 upgrade (#3178, thanks @fibonacci-matrix)
* Use "paperclip" icon from Pinhead for stationary shops (#3177, thanks @fibonacci-matrix)
* Use more appropriate icon for "Food Bank" instances (#3171, thanks @fibonacci-matrix)
* Use icon for city gate form Pinhead project, thanks to quincylvania for it (#3160, thanks @Geo-2695)
* Use a better icon for city wall, from Pinhead project (#3161, thanks @Geo-2695)
* `shop=interior_decoration` icon from OSM Carto (#3117, thanks @fibonacci-matrix)
* stop inheritance for advertising sign in `moreFields` (#3105, thanks @matkoniecz)
* add `ref=` to `moreFields` of advertising features (#3104, thanks @matkoniecz)
* Add translatable strings for `design` values for power towers and fix one of tag values (#2973, thanks @fibonacci-matrix)
* Unify `craft=brewery` label (#3029, thanks @matkoniecz)
* Add `expectedVertices` for aerialway features (#3084, thanks @matkoniecz)
* Add `inscription=` to `highway=milestone` (#3035, thanks @matkoniecz)
* add `operator=` field to `route=road` (#3027, thanks @matkoniecz)
* Add `covered`, `indoor`, `layer` fields to `_platform_point` preset (#3033, thanks @matkoniecz)
* Use single nicer t-shirt icon instead of two different t-shirt icons (#3050, thanks @matkoniecz)
* Add translatable options to `place=` dropdown. (#3053, thanks @matkoniecz)
* Add `inscription=` to `historic=aircraft` (#3052, thanks @matkoniecz)
* Add `expectedVertices` for `route=ferry` (#3086, thanks @matkoniecz)
* Show `operator` on `route=bicycle` (#3067, thanks @matkoniecz)
* Add `piste:takeoff=yes` in `expectedVertices` for `man_made=ski_jump` (#3085, thanks @matkoniecz)
* Add `inscription=` field to `advertising=sign` (#3079, thanks @matkoniecz)
* Add `inscription=` field to `historic=building` - in additional fields (#3080, thanks @matkoniecz)
* Start adding `expectedVertices` to waterways (#3089, thanks @matkoniecz)
* Make confusing addTags follow typical setup (#3151, thanks @matkoniecz)
* Switch members order in boundary and multipolygon relations, so "outer" roles come before "inner" roles (#3146, thanks @bryceco)
* Use a better icon for shipwreck from Pinhead (#3120, thanks @Geo-2695)
* A better baseball (and softball) icon (#3119, thanks @fibonacci-matrix)
* Trying to explain the difference between "Roundabout" and "Circular" (#3088, thanks @fibonacci-matrix)
* Allow `natural=arch` on lines (#3116, thanks @DhairyasheelS)
* A better planetarium icon (#3115, thanks @fibonacci-matrix)
* Dog Excrement Bin icon (#3114, thanks @fibonacci-matrix)

#### Deprecated Tags

* Fix loss of correct parking values when converting parking:orientation without side to only orientation (#3271, thanks @nickrsan)
* deprecated.json - upgrade also to `man_made=petroleum_well` if doing this upgrade at all (#3211, thanks @matkoniecz)
* Deprecate `man_made=well` deprecation as it may be `man_made=water_well` or `man_made=petroleum_well` (#3217, thanks @matkoniecz)
* Drop `leisure=beach` -> `natural=beach` replacement (#3173, thanks @matkoniecz)
* power=substation + location=kiosk - deprecation target got deprecated already (#3192, thanks @matkoniecz)
* Remove autoreplacement of ambiguous case for `building:level` (#3182, thanks @matkoniecz)
* Upgrading to bicyle=yes where bicycle=yes was supposed to be, drop suspect assumption (#3181, thanks @matkoniecz)

#### Bug Fixes

* Revert "added access field to bicycle parking presets" as this field is inherited already (#3291, thanks @matkoniecz)
* added access field to bicycle parking presets (#3290, thanks @paulklie)
* Fix loss of correct parking values when converting parking:orientation without side to only orientation (#3271, thanks @nickrsan)
* Use "dove" icon from Pinhead, replacing broken Font Awesome icon (#3253, thanks @fibonacci-matrix)
* Use paint roller icon from Pinhead, replacing icon with broken `viewBox` (#3247, thanks @fibonacci-matrix)
* Fix inheritance of fields for mangroves (#3165, thanks @matkoniecz)
* Upgrading to bicyle=yes where bicycle=yes was supposed to be, drop suspect assumption (#3181, thanks @matkoniecz)
* Use "venus" icon from Pinhead for gynaecologists, fixes regression in the Font Awesome 6 → 7 upgrade (#3195, thanks @fibonacci-matrix)
* Use a patterned ticket icon for lottery shops, workaround for regression in the Font Awesome 6 → 7 upgrade (#3183, thanks @fibonacci-matrix)
* Use a patterned ticket icon, workaround for regression in the Font Awesome 6 → 7 upgrade (#3178, thanks @fibonacci-matrix)
* Use "paperclip" icon from Pinhead for stationary shops (#3177, thanks @fibonacci-matrix)
* Add translatable strings for `design` values for power towers and fix one of tag values (#2973, thanks @fibonacci-matrix)
* Handle "geometry" label correctly in drafting release description (#3123, thanks @matkoniecz)

#### Documentation and Other Changes

* Link relevant preset file in SCHEMA.md (#3304, thanks @matkoniecz)
* Fix typo in docs. (#3308, thanks @matkoniecz)
* Warn about expectedVertices having unsearchable preset (#3287, thanks @matkoniecz)
* Install ELI under its scoped package name in staging build (#3285, thanks @HellMapGoesCoding)
* be more clear that tagging changes should not be lead or started by iD presets (#3257, thanks @matkoniecz)
* my OpenStreetMap Foundation grant was completed (#3254, thanks @matkoniecz)
* Asssorted phrasing improvements in SCHEMA.md documentation (#3143, thanks @matkoniecz)
* Guide user how to obtain data and reaffirm that this data is machine-readable set of properties (#3095, thanks @matkoniecz)
* Use identifier as more clear than name (#3157, thanks @matkoniecz)
* Detect referencing nonexisting attribute (#3139, thanks @matkoniecz)
* Handle "geometry" label correctly in drafting release description (#3123, thanks @matkoniecz)
* align should/must in schema and SCHEMA.md (#3145, thanks @matkoniecz)
* Clarify renaming version in schema docs (#3148, thanks @FloEdelmann)
* link data/fields in docs (#3127, thanks @matkoniecz)
* SCHEMA.md documentation - do not reference deleted preset (#3130, thanks @matkoniecz)
* Document `reference` property for fields (#3129, thanks @matkoniecz)
* Simplify and fix links in docs (deprecation doc was linking deprecated repo :) ) (#3131, thanks @matkoniecz)
* Fix docs: `placeholder` reference does not import also `terms` (#3132, thanks @matkoniecz)
* Documentation improvements: fix fields mentions (#3133, thanks @matkoniecz)
* cycleway field was renamed in 6.0.0 (#3137, thanks @matkoniecz)
* Support references in `string.options.*.title` (#2920, thanks @k-yle)


# [7.3.0](https://github.com/openstreetmap/id-tagging-schema/releases/tag/v7.3.0)
##### 2026-Oct-11

#### Significant Changes

* Add relation structure definitions for variety of relations (#2927, thanks @k-yle)
* Allow to specify related vertex presets, and define such for `power=line`/`minor_line` and house presets (#2454, thanks @matkoniecz)
* Add relation structure definitions for restrictions (#2925, thanks @k-yle)
* Add relation structure definitions for area/boundary structure (#2923, thanks @k-yle)

#### Changes to the Schema for Defining Presets

* support cross-references in relation.role\_labels (#3041, thanks @k-yle)
* Allow to specify related vertex presets, and define such for `power=line`/`minor_line` and house presets (#2454, thanks @matkoniecz)
* If geometry field is specified for members it should contain at least one geometry - enforce it with schema (#2940, thanks @matkoniecz)
* Narrow down valid values with pattern, where possible (#2895, thanks @matkoniecz)
* Fix schema validation for special `restrictions` field type (#2849, thanks @matkoniecz)
* Define default value of `increment` property in field schema as 1 (#2861, thanks @matkoniecz)
* Enforce string pattern of `stringsCrossReference` property in json-schema (#2851, thanks @matkoniecz)
* Fix schema to allow empty strings as roles (#2847, thanks @matkoniecz)

#### New Presets

* Add sun shelter preset (#2918, thanks @SaifuddinM23)
* Create unsearchable presets for `restriction=no_entry`/`no_exit` (#2930, thanks @k-yle)
* Add multifaith place of worship preset (#1951, thanks @dheeraj12347)
* Add preset for `railway=platform_edge` (#1745, thanks @Dimitar5555)

#### New and Changed Fields

* Use Temaki icons for traffic calming options (#3090, thanks @SaifuddinM23)
* Change tower/platforms field to integer (#3020, thanks @SaifuddinM23)
* Add translatable `construction=` options for `highway=construction` (#3045, thanks @SaifuddinM23)
* Provide translated options for `shop` and `disused:shop` dropdowns. (#2987, thanks @matkoniecz)
* Avoid unnecessary `yes` values silently applied by `healthcare_therapist=` field (#3030, thanks @matkoniecz)
* Avoid unnecessary `yes` values silently applied by `fitness_station=` field (#3021, thanks @matkoniecz)
* Avoid unnecessary `yes` values silently applied by `manhole=` field (#3022, thanks @matkoniecz)
* Reorder `substation` field values (#3024, thanks @Dimitar5555)
* Change windings field to integer (#3010, thanks @SaifuddinM23)
* Change couplings field to integer (#3007, thanks @SaifuddinM23)
* Change plots field to integer (#2997, thanks @SaifuddinM23)
* Fix bad typeCombo for `government` field (#2993, thanks @matkoniecz)
* Add `material=ceramic` as field value (#2962, thanks @matkoniecz)
* Add cuisine=waffle value - as "Waffles" (#2906, thanks @matkoniecz)
* Add `resource=lead`/`silver`/`copper` as field value (#2948, thanks @matkoniecz)
* Change cables field to integer (#2998, thanks @SaifuddinM23)
* Use integer type for underground building level  (#2988, thanks @SaifuddinM23)
* Use integer type for step\_count field (#2982, thanks @SaifuddinM23)
* Use integer type for `capacity:disabled` tag (#2980, thanks @SaifuddinM23)
* Use integer type for flats field (#2979, thanks @SaifuddinM23)
* Use integer type for population field (#2976, thanks @SaifuddinM23)
* Use integer type for seats field (#2974, thanks @SaifuddinM23)
* Use integer type for rooms field (#2969, thanks @SaifuddinM23)
* Use integer type for screen field (#2968, thanks @SaifuddinM23)
* Use integer type for par field (#2964, thanks @SaifuddinM23)
* Use integer type for devices field (#2961, thanks @SaifuddinM23)
* Use integer type for faces field (#2960, thanks @SaifuddinM23)
* Use integer type for phases field (#2959, thanks @SaifuddinM23)
* Use integer type for count field (#2958, thanks @SaifuddinM23)
* Use integer type for admin\_level field (#2957, thanks @SaifuddinM23)
* Use integer type for layer field (#2956, thanks @SaifuddinM23)
* Use integer type for layer\_1 field (#2949, thanks @SaifuddinM23)
* Mark `climbing:bolts` tag as integer (#2912, thanks @matkoniecz)
* Remove house=terrace as an option for building=house (as it is never a valid combination, a valid house=terraced is still listed) (#2902, thanks @confusedbuffalo)

#### Changed Presets

* Reused translations for `entrance=*` (#3005, thanks @fibonacci-matrix)
* Use Temaki icons for traffic calming options (#3090, thanks @SaifuddinM23)
* Use pinhead icon for historic fortress from osmcarto (#3097, thanks @Geo-2695)
* Use pinhead icon for historic fort from osmcarto (#3096, thanks @Geo-2695)
* Stop demanding `public_transport=station` on all `amenity=bus_station` (#2823, thanks @Geo-2695)
* Add relation structure definitions for variety of relations (#2927, thanks @k-yle)
* inherit `operator=` from power in `power=switchgear` (#3034, thanks @matkoniecz)
* fix solar thermal collector bug that could induce wrong `generator:output:electricity=yes` (#3048, thanks @matkoniecz)
* `amenity=ice_cream` shop must not inherit all `fields` from `shop=` (#3069, thanks @matkoniecz)
* Use "tractor" icon for `craft=agricultural_engines` (#3072, thanks @fibonacci-matrix)
* Unify `castle_type=fortress` label (#3044, thanks @fibonacci-matrix)
* Add icons for 'craft' combobox (#2633, thanks @fibonacci-matrix)
* `playground=` - use preset icons in dropdown where dedicated icon exists (#2989, thanks @matkoniecz)
* Use dedicated rehabilitation icon (from Temaki) also in dropdown (#2990, thanks @matkoniecz)
* Provide translated options for `shop` and `disused:shop` dropdowns. (#2987, thanks @matkoniecz)
* Fix inheritance of fields for wetlands. (#3001, thanks @matkoniecz)
* Use kidney icon for Dialysis Centers, the same as for Nephrologists (#3038, thanks @fibonacci-matrix)
* Use pinhead icon for manor from OSM Carto (#3031, thanks @Geo-2695)
* Change `office=telecommunication` icon to suitcase (#3009, thanks @Dimitar5555)
* Add missing values for `historic` combo that have presets and reuse translations for `historic=millstone` (#3004, thanks @fibonacci-matrix)
* Allow to specify related vertex presets, and define such for `power=line`/`minor_line` and house presets (#2454, thanks @matkoniecz)
* Remove taginfo suggestions from `bollard` key (#2971, thanks @matkoniecz)
* Add "roof" and "car roof" as search terms for building=carport (#2950, thanks @matkoniecz)
* Add "bicycle stand" search term to amenity=bicycle\_parking (#2951, thanks @matkoniecz)
* Use chicane icon in dropdown (#2952, thanks @matkoniecz)
* Add station fields to the hidden `railway=halt` preset (#2913, thanks @Geo-2695)
* Add translations for `shelter_type` combo (#2991, thanks @fibonacci-matrix)
* Reused translation for `crossing=traffic_signals` (#2965, thanks @fibonacci-matrix)
* Change icon for bathing place preset (#2978, thanks @paulklie)
* Add relation structure definitions for restrictions (#2925, thanks @k-yle)
* Add relation structure definitions for area/boundary structure (#2923, thanks @k-yle)
* Align search terms for parking presets (#2896, thanks @matkoniecz)
* Rename "Crossing With Pedestrian Signals" preset to "Crossing With Traffic Signals" (#2845, thanks @matkoniecz)
* Use dedicated rehabilitation icon (from Temaki) (#2732, thanks @matkoniecz)
* Make one of podiatrist preset unsearchable (#2875, thanks @matkoniecz)
* Use the same icon for ice cream and frozen yogurt (#2888, thanks @matkoniecz)
* Add diet tags to moreFields in bakery and pastry presets (#2886, thanks @matkoniecz)
* Improve discoverability of common street presets (#2092, thanks @maansi33)
* Use more fiiting icon for river rapids ride (from National Park Service icon set, via Pinhead) (#2914, thanks @Geo-2695)
* Carport: only have capacity and height properties shown by default, promote address, level count less (#2909, thanks @jpfauatwork)
* Remove undocumented value "hobby" for key `scuba_diving:` (#2905, thanks @matkoniecz)
* Updating vending label "Sweets" to "Candy" to make it US English (#2911, thanks @SaifuddinM23)
* US English fix: change 'Kerb' to 'Curb' in parking fields (#2783, thanks @lokendra005)
* Include aliases and terms from podiatrist preset (from other podiatrist preset) (#2874, thanks @matkoniecz)
* Inherit `shop` fields in `shop=pasta` preset (#2872, thanks @matkoniecz)
* Barber - inherit fields from hairdresser preset, as they exactly match (#2873, thanks @matkoniecz)
* Use `pinhead-laptop` icon for internet cafe (#2882, thanks @Geo-2695)

#### Deprecated Tags

* Stop demanding `public_transport=station` on all `amenity=bus_station` (#2823, thanks @Geo-2695)
* `parking:orientation` should only show deprecation warning on parking features (#2932, thanks @tyrasd)
* Remove deprecation rule for `wood=mixed` (#2899, thanks @matkoniecz)
* Remove suggestion to add `public_transport=station` to all `railway=station` (#2878, thanks @Geo-2695)

#### Bug Fixes

* fix solar thermal collector bug that could induce wrong `generator:output:electricity=yes` (#3048, thanks @matkoniecz)
* `amenity=ice_cream` shop must not inherit all `fields` from `shop=` (#3069, thanks @matkoniecz)
* `parking:orientation` should only show deprecation warning on parking features (#2932, thanks @tyrasd)
* Avoid unnecessary `yes` values silenty applied by `healthcare_therapist=` field (#3030, thanks @matkoniecz)
* Avoid unnecessary `yes` values silenty applied by `fitness_station=` field (#3021, thanks @matkoniecz)
* Avoid unnecessary `yes` values silenty applied by `manhole=` field (#3022, thanks @matkoniecz)
* Fix inheritance of fields for wetlands. (#3001, thanks @matkoniecz)
* Fix bad typeCombo for `government` field (#2993, thanks @matkoniecz)
* Fix relationCrossReference bug (#2922, thanks @k-yle)
* Remove undocumented value "hobby" for key `scuba_diving:` (#2905, thanks @matkoniecz)
* fix `*:both:*:both` keys appearing in the taginfo project file (#2903, thanks @k-yle)
* Fix schema validation for special `restrictions` field type (#2849, thanks @matkoniecz)
* locationSetCrossReference can reference both fields and presets (#2859, thanks @matkoniecz)
* Fix definition of `listReusedIcons` build option: it may be a number (#2867, thanks @matkoniecz)
* Fix schema to allow empty strings as roles (#2847, thanks @matkoniecz)
* Retitle label to one not hijacked by dependabot (#2846, thanks @matkoniecz)

#### Documentation and Other Changes

* support cross-references in relation.role\_labels (#3041, thanks @k-yle)
* don't send empty relation roles to transifex (#3040, thanks @k-yle)
* Update CONTRIBUTING.md about wiki items and wiki links (#1600, thanks @zbycz)
* Simplify overly complex phrasing in README (#2992, thanks @matkoniecz)
* Document NLnet funding in GOVERNANCE.md (European Union funding via NLnet for @matkoniecz) (#3025, thanks @matkoniecz)
* Allow to specify related vertex presets, and define such for `power=line`/`minor_line` and house presets (#2454, thanks @matkoniecz)
* Remove duplicated misplaced sentence in docs (#2944, thanks @matkoniecz)
* use different example of a field (#2929, thanks @matkoniecz)
* Add missing commas in documentation (#2942, thanks @matkoniecz)
* Clarify that a `type=multipolygon` relations are not relations (#2945, thanks @matkoniecz)
* Indicate that relation structure definition is optional (#2946, thanks @matkoniecz)
* fix typo (extaTerms -> extraTerms) (#2938, thanks @matkoniecz)
* fields may have `relation` as geometry type (#2937, thanks @matkoniecz)
* fix redirect (#2934, thanks @matkoniecz)
* remove usage stats as section in PULL\_REQUEST\_TEMPLATE (#2836, thanks @matkoniecz)
* Clarify what exactly the `key` property does in `prerequisiteTags` (#2933, thanks @tyrasd)
* It is Taginfo not TagInfo - fix typo in documentation (#2892, thanks @matkoniecz)
* tweak terms description in issue template (#2891, thanks @matkoniecz)
* do not suggest that testing is optional (#2834, thanks @matkoniecz)
* Mention terms for fields in SCHEMA.md (#2890, thanks @matkoniecz)
* Fix relationCrossReference bug (#2922, thanks @k-yle)
* Support full-width comma in translation terms (#2904, thanks @SaifuddinM23)
* fix `*:both:*:both` keys appearing in the taginfo project file (#2903, thanks @k-yle)
* use arabic comma workaround also for terms of presets (#2852, thanks @matkoniecz)
* remove dead code (#2881, thanks @matkoniecz)
* Remove deprecation section from "new tag" issue template (#2837, thanks @matkoniecz)
* mention CoC in GOVERNANCE.md (#2880, thanks @matkoniecz)
* More clear errors - undo splitting before logging (#2885, thanks @matkoniecz)
* Clarify that fields can stand for `fields` exclusively or also for `moreFields` (#2863, thanks @matkoniecz)
* Fix example and documentation of `geometry` property in SCHEMA.md (#2860, thanks @matkoniecz)
* locationSetCrossReference can reference both fields and presets (#2859, thanks @matkoniecz)
* minValue, maxValue, increment are also for integer fields (#2876, thanks @matkoniecz)
* Add section for json-schema PRs in changelog (#2868, thanks @matkoniecz)
* Document categories and default listing in SCHEMA.md (#2857, thanks @matkoniecz)
* Move general rules to general guidelines, as it applies not only to submitting issues (#2856, thanks @matkoniecz)
* Replace (deprecated) `substr` with `substring` method (#2866, thanks @matkoniecz)
* Remove duplicate links to code of conduct / privacy policy (#2853, thanks @matkoniecz)
* Try to give hints about how to start creating a new preset (#2864, thanks @matkoniecz)
* Change wording in schema documentation to be more editor-neutral (#2865, thanks @matkoniecz)
* Fix definition of `listReusedIcons` build option: it may be a number (#2867, thanks @matkoniecz)
* Fix examples for `matchTags` in schema for relation members (#2848, thanks @matkoniecz)
* Retitle label to one not hijacked by dependabot (#2846, thanks @matkoniecz)
* minor grammar fix (#2850, thanks @matkoniecz)
* fix typo (#2858, thanks @matkoniecz)
* fix typo (#2862, thanks @matkoniecz)


# [7.2.0](https://github.com/openstreetmap/id-tagging-schema/releases/tag/v7.2.0)
##### 2026-Sep-09

#### New Presets

* create preset for 'Offshore Platform' (#1714, thanks @k-yle)
* Add unsearchable `aerialway=station` preset without public transport tags and update related icons (#2309, thanks @Geo-2695)
* Better handling of Bunker silo and Silo contents, including new Crop Silo preset (#2313, thanks @Bjoern94)
* Add dedicated surface parking preset (#2679, thanks @ak8abhinay)

#### New and Changed Fields

* Avoid duplicate drive-through field on ATMs (#2814, thanks @Dimitar5555)
* Use integer field type for lanes and set minimum number of lanes to 1 (#2819, thanks @matkoniecz)
* add boat rental types (#2708, thanks @andrewharvey)
* `contact:mastodon` (#2312, thanks @cuatim)
* Better handling of Bunker silo and Silo contents, including new Crop Silo preset (#2313, thanks @Bjoern94)
* add `toilets:hands_drying` (#1730, thanks @k-yle)
* Limit `drive_through` field for ATMs to specific countries (please create issue if more countries should have this field as prominent one) (#2668, thanks @Dimitar5555)
* Add pedagogy as extra field for schools/preschools (#2276, thanks @RudyTheDev)

#### Changed Presets

* Add opening\_hours field to playground preset (#2840, thanks @FloEdelmann)
* Change "centre" to American English spelling (#2665, thanks @FloEdelmann)
* Better preset name for bare `amenity=parking` (#2738, thanks @matkoniecz)
*  Add category for advertising features (#2809, thanks @matkoniecz)
* add outdoor\_seating to restaurant in fields (#2785, thanks @matkoniecz)
* add "equestrian" to search terms of shop=sports (#2718, thanks @matkoniecz)
* Try better icon for miniature golf (#2770, thanks @matkoniecz)
* remove preset for `route=power` relations (#2816, thanks @matkoniecz)
* Offer the segregated field on shared refuge island presets (#2792, thanks @KTibow)
* Add `width` to the `waterway=drain` (#2672, thanks @Geo-2695)
* Change childcare, kindergarten and school icons (#2543, thanks @Dimitar5555)
* move phone= to more fields for shops in general (#2720, thanks @matkoniecz)
* move address in dog\_park to moreFields (#2772, thanks @matkoniecz)
* remove ep\_geldkarte from payment\_multi (#2786, thanks @matkoniecz)
* try to make building=service more findable (#2779, thanks @matkoniecz)
* person\_wearing\_martial\_arts\_belt\_front\_kicking icon for dojo (#2773, thanks @matkoniecz)
* add religion/religious search terms to PoW (#2778, thanks @matkoniecz)
* more search terms for midwife (#2781, thanks @matkoniecz)
* Don't show `denomination` field when `religion` is empty (#2782, thanks @Dimitar5555)
* Avoid duplicate drive-through field on post boxes (#2787, thanks @amannsan)
* US English fix: change 'storey' to 'story' in house field description (#2764, thanks @ak8abhinay)
* Icons for mixed and leafless forests in the `leaf_type` combobox (#2695, thanks @fibonacci-matrix)
* US English fix: change 'Counselling Center' to 'Counseling Center' (#2765, thanks @ak8abhinay)
* Remove `replacement` from the hidden ferry terminal preset (#2488, thanks @Geo-2695)
* use dedicated OSM Carto icon for public bookcase rather than library one (#2730, thanks @matkoniecz)
* add some terms for street cabinet (#2725, thanks @matkoniecz)
* tweak phone/website for pharmacy and hairdresser (#2719, thanks @matkoniecz)
* use dedicated OSM Carto icon for cave rather than a triangle (#2731, thanks @matkoniecz)
* subject:wikidata for monument in moreFields (#2753, thanks @matkoniecz)
* remove collection\_times for Dog Excrement Bin (#2752, thanks @matkoniecz)
* Try kidneys icon for nephrology (#2735, thanks @Dimitar5555)
* Use book\_with\_bookmark\_in\_slot Pinhead icon for library dropoff (#2743, thanks @ooosssay)
* US English fix: update 'Grey' to 'Gray' in seamark beacon lateral colour (#2763, thanks @ak8abhinay)
* Add self\_service and self\_checkout to more features (#2301, thanks @cuatim)
* Reused the translation key for `pharmacy` in the combo box (#2696, thanks @fibonacci-matrix)
* Add website field to standard preset for shops \*help in testing and reviewing impact welcome\* (#2669, thanks @matkoniecz)
* Better handling of Bunker silo and Silo contents, including new Crop Silo preset (#2313, thanks @Bjoern94)
* Use more appropriate icon for `tourism/artwork/bust` (#2698, thanks @fibonacci-matrix)
* set "matchScore": 0.9 for train wash, as it should rank lower than say train station as it is obscure and expert type of facility (#2639, thanks @matkoniecz)
* add "women's healthcare" to midwife preset (#2678, thanks @matkoniecz)
* Limit `drive_through` field for ATMs to specific countries (please create issue if more countries should have this field as prominent one) (#2668, thanks @Dimitar5555)
* unify inconsistent preset labels (#2592, thanks @k-yle)

#### Deprecated Tags

* Stop suggesting footway-to-path replacement (#2788, thanks @amannsan)

#### Bug Fixes

* add missing newline and unbreak quote (#2835, thanks @matkoniecz)
* Avoid duplicate drive-through field on ATMs (#2814, thanks @Dimitar5555)
* fix checking of referenced presets in build script (#2817, thanks @matkoniecz)
* Avoid duplicate drive-through field on post boxes (#2787, thanks @amannsan)
* fix broken taginfo reports for addTags, list removeTags as belonging to preset (as code intended) (#2750, thanks @matkoniecz)

#### Documentation and Other Changes

* Added dedicated section for major changes in release-drafter.yml (#2818, thanks @matkoniecz)
* add missing newline and unbreak quote (#2835, thanks @matkoniecz)
* Update GUIDELINES.md allowing non-US English in search terms (#2693, thanks @matkoniecz)
* extract icon code to own function (#2822, thanks @matkoniecz)
* fix checking of referenced presets in build script (#2817, thanks @matkoniecz)
* stop PRs about patch updates to eslint-plugin (#2716, thanks @matkoniecz)
* automatically include american english terms in other english dialects (#2707, thanks @k-yle)
* fix broken taginfo reports for addTags, list removeTags as belonging to preset (as code intended) (#2750, thanks @matkoniecz)
* simplify eslint config (#2747, thanks @k-yle)
* move the sorted-terms validator to a custom lint rule (#2684, thanks @k-yle)
* simplify CI deploy pipeline (#2687, thanks @k-yle)
* reduce dependabot spam to once a month (#2723, thanks @matkoniecz)
* remove duplicate CI job (#2686, thanks @k-yle)
* run prettier via eslint (#2683, thanks @k-yle)
* ban empty strings in the json schema (#2709, thanks @k-yle)
* remove shelljs dependency (#2706, thanks @k-yle)
* drop node-fetch dependency (#2690, thanks @nightcityblade)
* replace jsonschema validator library with ajv (#2682, thanks @k-yle)
* try to be more clear and less confusing about smart inheritance (#2691, thanks @matkoniecz)



# 7.1.0
##### 2026-Aug-07

* Merged the schema-builder repository (with contained documentation, schema definitions, and build scripts) into this repository ([#2431], thanks [@k-yle])

#### New Presets

* Add building=tent ([#2631], thanks [@matkoniecz])
* Add Rooftop Solar Thermal Collector preset ([#2082], thanks [@ak8abhinay])
* Add preset for historic=millstone with updated icon (#1067) ([#2589], thanks [@ashree2118])
* Add leisure=schoolyard ([#134], thanks [@TurnrDev])
* Add bicycle charging station ([#2418], thanks [@paulklie])
* add hidden preset for bicycle charging station with bicycle=designated ([#2603], thanks [@paulklie])

#### New and Changed Fields

* Add building=tent ([#2631], thanks [@matkoniecz])
* Add national cuisines to cuisine field options  ([#2657], thanks [@ak8abhinay])
* Change `surveillance:type` field from combo to radio ([#2481], thanks [@FloEdelmann])
* Merge US and global presets for post boxes ([#2645], thanks [@matkoniecz])
* Add translatable strings to field seamark:beacon\_isolated\_danger:shape ([#1014], thanks [@kjonosm])
* Add `cuisine=syrian` support [should it wait for 500 uses?] ([#1573], thanks [@matkoniecz])
* Add `office=translator` to `office` combobox ([#2635], thanks [@fibonacci-matrix])
* Split booking from general reservation field ([#2549], thanks [@matkoniecz])
* Add description to Removable Bollard string to make it clear the values includes bollards which are removable only with a key ([#1534], thanks [@andrewharvey])
* Add back crossing:markings=zebra:bicolour in Poland ([#2552], thanks [@matkoniecz])
* Use proper `prerequisiteTag`s for cycle\_barrier ([#2444], thanks [@k-yle])
* Change `opening_hours`-like fields to `type=schedule` (iD will link oh evaluator) ([#1537], thanks [@k-yle])
* Move capacity to moreFields for amenity=public\_bookcase ([#2400], thanks [@matkoniecz])
* Add `ref:mastr` field for power plant/generator presets ([#2250], thanks [@FloEdelmann])
* Exclude `stop` field for stop signs in Bulgaria, as all are `stop=minor` ([#1539], thanks [@Dimitar5555])
* Add `allowDuplicates` to destination fields ([#1418], thanks [@k-yle])

#### Changed Presets

* Use less abstract icon for playground=map ([#2486], thanks [@matkoniecz])
* Add "surface parking" term to parking.json ([#2380], thanks [@matkoniecz])
* Use simpler icon for millstone ([#2610], thanks [@matkoniecz])
* Use Temaki icon also for playground=slide, not only dropdown option ([#2662], thanks [@matkoniecz])
* Use more specific icon for playground=pump, matching dropdown ([#2660], thanks [@matkoniecz])
* Use temaki-cushion icon for playground=cushion (by marensiegel from Temaki) ([#2659], thanks [@matkoniecz])
* Remove hidden landuse=pond preset used 3 times worldwide ([#2656], thanks [@matkoniecz])
* Moved the terms to the presets from which the names are copied ([#2674], thanks [@fibonacci-matrix])
* Reused translations for some presets where the relation is the primary ([#2664], thanks [@fibonacci-matrix])
* Add translation keys for Scuba Diving fill options ([#2655], thanks [@fibonacci-matrix])
* Remove landuse=farm preset ([#2650], thanks [@matkoniecz])
* Merge US and global presets for post boxes ([#2645], thanks [@matkoniecz])
* Add dam term to reservoir ([#2600], thanks [@matkoniecz])
* Reuse translation for "Bus Station / Terminal" ([#2651], thanks [@fibonacci-matrix])
* Reuse translations for `landuse=basin` ([#2652], thanks [@fibonacci-matrix])
* Reuse translations for unsearchable presets that have an unambiguous replacement ([#2646], thanks [@fibonacci-matrix])
* Add translations for Scuba Diving Services ([#2630], thanks [@fibonacci-matrix])
* Reuse translations for unsearchable presets ([#2636], thanks [@fibonacci-matrix])
* Reuse more translations for 'healthcare' combobox ([#2629], thanks [@fibonacci-matrix])
* Use healthcare icons for fields (Part 1) ([#2621], thanks [@fibonacci-matrix])
* Use 'Physical Therapist' instead of 'Physiotherapist' ([#2611], thanks [@mugdhachalla])
* Improve opening\_hours placeholder clarity ([#2140], thanks [@eeshm])
* Remove ele= for shop= ([#2565], thanks [@matkoniecz])
* Make differences more clear in traffic\_calming= dropdown icons ([#2485], thanks [@matkoniecz])
* Glacial erratic is by definition not attached ([#2478], thanks [@matkoniecz])
* Amenity=ice\_cream shop can inherit from shop= ([#2566], thanks [@matkoniecz])
* Use better life\_ring icon from Pinhead, thanks westnordost for the icon ([#2548], thanks [@matkoniecz])
* Try more readable icon for Archery Range from Pinhead, thanks to westnordost for the icon ([#2547], thanks [@matkoniecz])
* Add name= field to natural=wetland ([#2560], thanks [@matkoniecz])
* Add relation role definitions for type=boundary and type=multipolygon ([#2576], thanks [@k-yle])
* Use country-neutral fax/mobile hints ([#2597], thanks [@Vectorial1024])
* Re-use translations for `strings.options.*` ([#2577], thanks [@k-yle])
* Use 'honeycomb' icon for `shop/honey` ([#2567], thanks [@fibonacci-matrix])
* Add `reference` to presets where the main tag is ambiguous ([#2544], thanks [@k-yle])
* Change icon of `aeroway=terminal` preset ([#2327], thanks [@Geo-2695])
* fix moreFields not inherited in shop=cheese ([#2536], thanks [@matkoniecz])
* Add air\_conditioning field to office=coworking ([#2556], thanks [@matkoniecz])
* Add destination to motorized roads ([#2569], thanks [@matkoniecz])
* Use sculpture for craft=sculptor, not wall-hanging picture - thanks to OpenHistoricalMap for icon and OpenHistoricalMap for importing it into Pinhead ([#2443], thanks [@matkoniecz])
* Add terms for apartments ([#2452], thanks [@paulklie])
* Selected a more appropriate icon for adoption agencies ([#2559], thanks [@fibonacci-matrix])
* Changed icon to "Meat" for restaurant/steakhouse ([#2455], thanks [@fibonacci-matrix])
* Use a crystall ball as an icon for esoteric shops ([#2459], thanks [@fibonacci-matrix])
* Better cheese icon for shop=cheese from Pinhead, thanks to ooosssay for the icon ([#2487], thanks [@matkoniecz])
* Replace the second-hand shop icon with the corresponding Carto icon ([#2462], thanks [@fibonacci-matrix])
* Use proper icon for traffic\_calming=mini\_bumps ([#2472], thanks [@matkoniecz])
* Use roentgen-traffic\_cushion for both preset and option ([#2473], thanks [@matkoniecz])
* power=tower may be referred to as a pylon, add also other terms ([#2450], thanks [@matkoniecz])
* Use "Venus" icon for gynaecologists ([#2464], thanks [@fibonacci-matrix])
* Use Pinhead icon for lifeguard - thanks NPMap for the icon and quincylvania for collecting it! ([#2438], thanks [@matkoniecz])
* Add icon for office/union ([#2447], thanks [@paulklie])
* Use a more appropriate icon for charity shops ([#2460], thanks [@fibonacci-matrix])
* Use "Blood drop" icon for haematologists ([#2467], thanks [@fibonacci-matrix])
* Add covered to fields of picnic table ([#2490], thanks [@RudyTheDev])
* Use "Lungs" icon for pulmonologists ([#2468], thanks [@fibonacci-matrix])
* Use "eye" icon for ophthalmologists ([#2463], thanks [@fibonacci-matrix])
* Use "Ear" icon for audiologists ([#2471], thanks [@fibonacci-matrix])
* Use "foot" icon for podiatrists ([#2469], thanks [@fibonacci-matrix])
* Set public transport presets with no defined vehicle mode (bus, tram etc.) to be non-searchable ([#2343], thanks [@Geo-2695])
* Use a more appropriate icon for Ticket Validators ([#2458], thanks [@fibonacci-matrix])
* Use a more appropriate icon for bagel fast foods ([#2461], thanks [@fibonacci-matrix])
* Changed icon to "tube and toothbrush" for `shop=chemist` ([#2457], thanks [@fibonacci-matrix])
* Make place=farm icon similar to other place= than physical features ([#2382], thanks [@matkoniecz])
* Remove `military=nuclear_explosion_site` preset ([#2392], thanks [@matkoniecz])
* Remove "Landuse" osmism from primary label, replace by "Land Use" ([#2375], thanks [@matkoniecz])
* Use "Heart with cross" icon for cardiologists ([#2465], thanks [@fibonacci-matrix])
* Smarter order of values for crossing field ([#2667], thanks [@ak8abhinay])
* Added icons and translations for 'therapist' combobox ([#2628], thanks [@fibonacci-matrix])
* Add religion identifiers to search terms of wayside shrine ([#2403], thanks [@matkoniecz])

#### Regional Presets and Fields

* Merge US and global presets for post boxes ([#2645], thanks [@matkoniecz])
* Start using `locationSetCrossReference` ([#2588], thanks [@k-yle])
* Add back crossing:markings=zebra:bicolour in Poland ([#2552], thanks [@matkoniecz])

#### Bug Fixes

* Fix bug with stringsCrossReference ([#2608], thanks [@k-yle])
* Add destination to motorized roads ([#2569], thanks [@matkoniecz])
* Fix field inheritance bug ([#2575], thanks [@k-yle])

#### Documentation and Other Changes

* Document consequence of instantiating preset with `"*"` wildcard value ([#2670], thanks [@matkoniecz])
* Describe that editors should likely support by-tag search ([#2619], thanks [@matkoniecz])
* Format JSON schema files ([#2616], thanks [@k-yle])
* Fix bug with stringsCrossReference ([#2608], thanks [@k-yle])
* Assign permissions specifically in deploy-preview.yml ([#2581], thanks [@matkoniecz])
* Convert the remaining build scripts to typescript ([#2545], thanks [@k-yle])
* Fix field inheritance bug ([#2575], thanks [@k-yle])
* Clarify that inheriting from not yet existing fields is fine, as futureproofing ([#2585], thanks [@matkoniecz])
* Fix build script on Windows assuming path separator for Regex ([#2546], thanks [@RudyTheDev])
* Add some nitpicking to preset docs. ([#2562], thanks [@matkoniecz])
* Ignore patch release updates of prettier ([#2206], thanks [@matkoniecz])
* Update mention of osmfeatures ([#2561], thanks [@westnordost])
* Link relevant code, fix bad references ([#2550], thanks [@matkoniecz])
* Improve docs for preset categories ([#2539], thanks [@tordans])
* Fix typo in SCHEMA.md ([#2537], thanks [@matkoniecz])
* Replace confusing mix of callbacks and promises ([#2480], thanks [@k-yle])
* Allow typescript to be used for the build scripts ([#2479], thanks [@k-yle])
* Validate `locationSet` at compile-time ([#2533], thanks [@k-yle])
* Mention =-1 and =reversible in context of onewayCheck field type ([#2456], thanks [@matkoniecz])
* Automatic set location-set to include planet ([#2437], thanks [@tyrasd])
* Direct link for roentgen icons repository ([#2489], thanks [@fibonacci-matrix])
* Fix minor bugs in the build scripts ([#2446], thanks [@k-yle])
* Fix typo in SCHEMA.md ([#2451], thanks [@matkoniecz])
* Handle "build" label in release-drafter ([#2441], thanks [@matkoniecz])
* Revert "Netlify preview: Add CORS for iD Staging deploy" ([#2436], thanks [@matkoniecz])

[#134]: https://github.com/openstreetmap/id-tagging-schema/pull/134
[#1014]: https://github.com/openstreetmap/id-tagging-schema/pull/1014
[#1418]: https://github.com/openstreetmap/id-tagging-schema/pull/1418
[#1534]: https://github.com/openstreetmap/id-tagging-schema/pull/1534
[#1537]: https://github.com/openstreetmap/id-tagging-schema/pull/1537
[#1539]: https://github.com/openstreetmap/id-tagging-schema/pull/1539
[#1573]: https://github.com/openstreetmap/id-tagging-schema/pull/1573
[#2082]: https://github.com/openstreetmap/id-tagging-schema/pull/2082
[#2140]: https://github.com/openstreetmap/id-tagging-schema/pull/2140
[#2206]: https://github.com/openstreetmap/id-tagging-schema/pull/2206
[#2250]: https://github.com/openstreetmap/id-tagging-schema/pull/2250
[#2327]: https://github.com/openstreetmap/id-tagging-schema/pull/2327
[#2343]: https://github.com/openstreetmap/id-tagging-schema/pull/2343
[#2375]: https://github.com/openstreetmap/id-tagging-schema/pull/2375
[#2380]: https://github.com/openstreetmap/id-tagging-schema/pull/2380
[#2382]: https://github.com/openstreetmap/id-tagging-schema/pull/2382
[#2392]: https://github.com/openstreetmap/id-tagging-schema/pull/2392
[#2400]: https://github.com/openstreetmap/id-tagging-schema/pull/2400
[#2403]: https://github.com/openstreetmap/id-tagging-schema/pull/2403
[#2418]: https://github.com/openstreetmap/id-tagging-schema/pull/2418
[#2431]: https://github.com/openstreetmap/id-tagging-schema/pull/2431
[#2436]: https://github.com/openstreetmap/id-tagging-schema/pull/2436
[#2437]: https://github.com/openstreetmap/id-tagging-schema/pull/2437
[#2438]: https://github.com/openstreetmap/id-tagging-schema/pull/2438
[#2441]: https://github.com/openstreetmap/id-tagging-schema/pull/2441
[#2443]: https://github.com/openstreetmap/id-tagging-schema/pull/2443
[#2444]: https://github.com/openstreetmap/id-tagging-schema/pull/2444
[#2446]: https://github.com/openstreetmap/id-tagging-schema/pull/2446
[#2447]: https://github.com/openstreetmap/id-tagging-schema/pull/2447
[#2450]: https://github.com/openstreetmap/id-tagging-schema/pull/2450
[#2451]: https://github.com/openstreetmap/id-tagging-schema/pull/2451
[#2452]: https://github.com/openstreetmap/id-tagging-schema/pull/2452
[#2455]: https://github.com/openstreetmap/id-tagging-schema/pull/2455
[#2456]: https://github.com/openstreetmap/id-tagging-schema/pull/2456
[#2457]: https://github.com/openstreetmap/id-tagging-schema/pull/2457
[#2458]: https://github.com/openstreetmap/id-tagging-schema/pull/2458
[#2459]: https://github.com/openstreetmap/id-tagging-schema/pull/2459
[#2460]: https://github.com/openstreetmap/id-tagging-schema/pull/2460
[#2461]: https://github.com/openstreetmap/id-tagging-schema/pull/2461
[#2462]: https://github.com/openstreetmap/id-tagging-schema/pull/2462
[#2463]: https://github.com/openstreetmap/id-tagging-schema/pull/2463
[#2464]: https://github.com/openstreetmap/id-tagging-schema/pull/2464
[#2465]: https://github.com/openstreetmap/id-tagging-schema/pull/2465
[#2467]: https://github.com/openstreetmap/id-tagging-schema/pull/2467
[#2468]: https://github.com/openstreetmap/id-tagging-schema/pull/2468
[#2469]: https://github.com/openstreetmap/id-tagging-schema/pull/2469
[#2471]: https://github.com/openstreetmap/id-tagging-schema/pull/2471
[#2472]: https://github.com/openstreetmap/id-tagging-schema/pull/2472
[#2473]: https://github.com/openstreetmap/id-tagging-schema/pull/2473
[#2478]: https://github.com/openstreetmap/id-tagging-schema/pull/2478
[#2479]: https://github.com/openstreetmap/id-tagging-schema/pull/2479
[#2480]: https://github.com/openstreetmap/id-tagging-schema/pull/2480
[#2481]: https://github.com/openstreetmap/id-tagging-schema/pull/2481
[#2485]: https://github.com/openstreetmap/id-tagging-schema/pull/2485
[#2486]: https://github.com/openstreetmap/id-tagging-schema/pull/2486
[#2487]: https://github.com/openstreetmap/id-tagging-schema/pull/2487
[#2489]: https://github.com/openstreetmap/id-tagging-schema/pull/2489
[#2490]: https://github.com/openstreetmap/id-tagging-schema/pull/2490
[#2533]: https://github.com/openstreetmap/id-tagging-schema/pull/2533
[#2536]: https://github.com/openstreetmap/id-tagging-schema/pull/2536
[#2537]: https://github.com/openstreetmap/id-tagging-schema/pull/2537
[#2539]: https://github.com/openstreetmap/id-tagging-schema/pull/2539
[#2544]: https://github.com/openstreetmap/id-tagging-schema/pull/2544
[#2545]: https://github.com/openstreetmap/id-tagging-schema/pull/2545
[#2546]: https://github.com/openstreetmap/id-tagging-schema/pull/2546
[#2547]: https://github.com/openstreetmap/id-tagging-schema/pull/2547
[#2548]: https://github.com/openstreetmap/id-tagging-schema/pull/2548
[#2549]: https://github.com/openstreetmap/id-tagging-schema/pull/2549
[#2550]: https://github.com/openstreetmap/id-tagging-schema/pull/2550
[#2552]: https://github.com/openstreetmap/id-tagging-schema/pull/2552
[#2556]: https://github.com/openstreetmap/id-tagging-schema/pull/2556
[#2559]: https://github.com/openstreetmap/id-tagging-schema/pull/2559
[#2560]: https://github.com/openstreetmap/id-tagging-schema/pull/256
[#2561]: https://github.com/openstreetmap/id-tagging-schema/pull/2561
[#2562]: https://github.com/openstreetmap/id-tagging-schema/pull/2562
[#2565]: https://github.com/openstreetmap/id-tagging-schema/pull/2565
[#2566]: https://github.com/openstreetmap/id-tagging-schema/pull/2566
[#2567]: https://github.com/openstreetmap/id-tagging-schema/pull/2567
[#2569]: https://github.com/openstreetmap/id-tagging-schema/pull/2569
[#2575]: https://github.com/openstreetmap/id-tagging-schema/pull/2575
[#2576]: https://github.com/openstreetmap/id-tagging-schema/pull/2576
[#2577]: https://github.com/openstreetmap/id-tagging-schema/pull/2577
[#2581]: https://github.com/openstreetmap/id-tagging-schema/pull/2581
[#2585]: https://github.com/openstreetmap/id-tagging-schema/pull/2585
[#2588]: https://github.com/openstreetmap/id-tagging-schema/pull/2588
[#2589]: https://github.com/openstreetmap/id-tagging-schema/pull/2589
[#2597]: https://github.com/openstreetmap/id-tagging-schema/pull/2597
[#2600]: https://github.com/openstreetmap/id-tagging-schema/pull/2600
[#2603]: https://github.com/openstreetmap/id-tagging-schema/pull/2603
[#2608]: https://github.com/openstreetmap/id-tagging-schema/pull/2608
[#2610]: https://github.com/openstreetmap/id-tagging-schema/pull/2610
[#2611]: https://github.com/openstreetmap/id-tagging-schema/pull/2611
[#2616]: https://github.com/openstreetmap/id-tagging-schema/pull/2616
[#2619]: https://github.com/openstreetmap/id-tagging-schema/pull/2619
[#2621]: https://github.com/openstreetmap/id-tagging-schema/pull/2621
[#2628]: https://github.com/openstreetmap/id-tagging-schema/pull/2628
[#2629]: https://github.com/openstreetmap/id-tagging-schema/pull/2629
[#2630]: https://github.com/openstreetmap/id-tagging-schema/pull/2630
[#2631]: https://github.com/openstreetmap/id-tagging-schema/pull/2631
[#2635]: https://github.com/openstreetmap/id-tagging-schema/pull/2635
[#2636]: https://github.com/openstreetmap/id-tagging-schema/pull/2636
[#2645]: https://github.com/openstreetmap/id-tagging-schema/pull/2645
[#2646]: https://github.com/openstreetmap/id-tagging-schema/pull/2646
[#2650]: https://github.com/openstreetmap/id-tagging-schema/pull/2650
[#2651]: https://github.com/openstreetmap/id-tagging-schema/pull/2651
[#2652]: https://github.com/openstreetmap/id-tagging-schema/pull/2652
[#2655]: https://github.com/openstreetmap/id-tagging-schema/pull/2655
[#2656]: https://github.com/openstreetmap/id-tagging-schema/pull/2656
[#2657]: https://github.com/openstreetmap/id-tagging-schema/pull/2657
[#2659]: https://github.com/openstreetmap/id-tagging-schema/pull/2659
[#2660]: https://github.com/openstreetmap/id-tagging-schema/pull/2660
[#2662]: https://github.com/openstreetmap/id-tagging-schema/pull/2662
[#2664]: https://github.com/openstreetmap/id-tagging-schema/pull/2664
[#2667]: https://github.com/openstreetmap/id-tagging-schema/pull/2667
[#2670]: https://github.com/openstreetmap/id-tagging-schema/pull/2670
[#2674]: https://github.com/openstreetmap/id-tagging-schema/pull/2674
[@eeshm]: https://github.com/openstreetmap/id-tagging-schema/pull/eeshm


# 7.0.0
##### 2026-Jul-08

### Breaking changes

* Update to schema-builder version 7, see [migration guide](https://github.com/ideditor/schema-builder/blob/v7/MIGRATION_GUIDE.md) ([#2255], thanks [@k-yle], [@matkoniecz] and others involved)
> [!IMPORTANT]
> see [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) for more details about each breaking change.

#### Other Changes

* Use Temaki icons to playground presets ([#2293], thanks [@aidenmurph])

[#2255]: https://github.com/openstreetmap/id-tagging-schema/pull/2255
[#2293]: https://github.com/openstreetmap/id-tagging-schema/pull/2293
[@aidenmurph]: https://github.com/aidenmurph


# schema-builder 7.0.0
##### 2026-July-08

###### Breaking changes

> [!IMPORTANT]
> see [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) for more details about each breaking change.

* :warning: Allow multiple values in `prerequisiteTag` property ([#87], thanks [@k-yle])
* :warning: Add _schedule_ field type ([#101], thanks [@1ec5])
* :warning: Add _integer_ field type ([#217], thanks [@k-yle])
* :warning: Store `terms` and `aliases` as an array in the translation files ([#227], thanks [@k-yle])
* :warning: Support discarding tags, not just keys ([#231], thanks [@k-yle])
* :warning: Pinhead icon set is allowed as an additional source for icons ([#300], thanks [@matkoniecz])

###### Non-breaking changes, which affect consumers

* Define a schema for relation members ([#174], thanks [@k-yle])
* Auto-generate type definitions from the json schema ([#177], thanks [@k-yle])
* Add `allowDuplicates` property for semi-combo fields ([#178], thanks [@k-yle])
* Dereference at build-time ([#281], thanks [@k-yle])
* Allow icons for radio field ([#291], thanks [@matkoniecz])
* Remove implicit inheritance ([#335], thanks [@matkoniecz])

###### Non-breaking changes, which do NOT affect consumers

* Allow individual field options to reference other translations ([#230], thanks [@k-yle])
* Fix invalid json schema for the `required` field ([#172], thanks [@k-yle])
* Add `$schema` and `$id` to all json schema for better IDE support ([#173], thanks [@k-yle])
* Fix invalid eslint config ([#176], thanks [@k-yle])
* Fix taginfo file not including base tags for `directionalCombo` ([#222], thanks [@k-yle])
* Fix taginfo file only including the last key-value pair in the object ([#223], thanks [@k-yle])
* Fix taginfo file having bogus key listed for `multiCombo`, make `multiCombo`, `manyCombo`, `check`, `defaultCheck`, `onewayCheck` listings more accurate, take into consideration `autoSuggestion` and `customValues` ([#331], thanks [@matkoniecz])
* List Roentgen icons in taginfo dataset ([#321], thanks [@matkoniecz])
* Allow fields & presets to reference the `locationSet` from other files ([#226], thanks [@k-yle])
* Consider other unicode commas when splitting translated `terms` ([#228], thanks [@k-yle])
* Make schemas stricter ([#242], thanks [@FloEdelmann])
  * Arrays that now have to be non-empty and only allow unique items: deprecated tags, field `keys`/`options`/`terms`, preset `fields`/`moreFields`/`terms`/`aliases`, preset defaults `point`/`vertex`/`line`/`area`/`relation`
  * Arrays that now have to be non-empty: field `locationSet.include`/`locationSet.exclude`
  * Objects that now have to be non-empty: field `strings`/`strings.options`/`strings.types`/`strings.placeholders`/`locationSet`/`icons`, preset `locationSet`
  * Objects that now disallow unknown properties: field `strings`/`strings.options`
  * Only strings are now allowed as field `icons` values
  * `rtype` is now required in field relation type `reference`s
  * `title` and `description` are now required in field `strings.options`
  * `name`, `icon` and `members` are now required in preset category
  * `point`, `vertex`, `line`, `area` and `relation` are now required in preset defaults
* Add validation for terms to be lowercase and sorted ([#243], thanks [@FloEdelmann])
* Be more clear when complaining during build about value ordering ([#325], thanks [@matkoniecz] and [@k-yle])

###### Docs

* Preset properties > `name`: Explain edge case of presets with underscore ([#147], thanks [@tordans])
* Explain that references don't respect the underscore convention ([#148], thanks [@tordans])
* Fix typo ([#171], thanks [@matkoniecz])
* Update directionalCombo docs to mention `:both` ([#179], thanks [@k-yle])
* Document "strings" with "title" and "description" ([#205], thanks [@tordans])
* Icons: Make table and add preview ([#254], thanks [@tordans])
* Better phrasing in documentation of referencing ([#256], thanks [@matkoniecz])
* link opening hours specs ([#274], thanks [@matkoniecz])
* fix some typos ([#292], thanks [@matkoniecz])
* fix broken links ([#328], thanks [@matkoniecz])
* improve `removeTags` documentation ([#332], thanks [@matkoniecz])

[#87]: https://github.com/ideditor/schema-builder/pull/87
[#101]: https://github.com/ideditor/schema-builder/pull/101
[#147]: https://github.com/ideditor/schema-builder/pull/147
[#148]: https://github.com/ideditor/schema-builder/pull/148
[#171]: https://github.com/ideditor/schema-builder/pull/171
[#172]: https://github.com/ideditor/schema-builder/pull/172
[#173]: https://github.com/ideditor/schema-builder/pull/173
[#174]: https://github.com/ideditor/schema-builder/pull/174
[#176]: https://github.com/ideditor/schema-builder/pull/176
[#177]: https://github.com/ideditor/schema-builder/pull/177
[#178]: https://github.com/ideditor/schema-builder/pull/178
[#179]: https://github.com/ideditor/schema-builder/pull/179
[#205]: https://github.com/ideditor/schema-builder/pull/205
[#217]: https://github.com/ideditor/schema-builder/pull/217
[#222]: https://github.com/ideditor/schema-builder/pull/222
[#223]: https://github.com/ideditor/schema-builder/pull/223
[#226]: https://github.com/ideditor/schema-builder/pull/226
[#227]: https://github.com/ideditor/schema-builder/pull/227
[#228]: https://github.com/ideditor/schema-builder/pull/228
[#230]: https://github.com/ideditor/schema-builder/pull/230
[#231]: https://github.com/ideditor/schema-builder/pull/231
[#242]: https://github.com/ideditor/schema-builder/pull/242
[#243]: https://github.com/ideditor/schema-builder/pull/243
[#254]: https://github.com/ideditor/schema-builder/pull/254
[#256]: https://github.com/ideditor/schema-builder/pull/256
[#274]: https://github.com/ideditor/schema-builder/pull/274
[#281]: https://github.com/ideditor/schema-builder/pull/281
[#291]: https://github.com/ideditor/schema-builder/pull/291
[#292]: https://github.com/ideditor/schema-builder/pull/292
[#300]: https://github.com/ideditor/schema-builder/pull/300
[#321]: https://github.com/ideditor/schema-builder/pull/321
[#325]: https://github.com/ideditor/schema-builder/pull/325
[#328]: https://github.com/ideditor/schema-builder/pull/328
[#331]: https://github.com/ideditor/schema-builder/pull/331
[#332]: https://github.com/ideditor/schema-builder/pull/332
[#335]: https://github.com/ideditor/schema-builder/pull/335


# 6.19.2
##### 2026-Jul-08

* `typeCombo` -> `combo`, to prevent useless `=yes` values (more cases) ([#2415], thanks [@matkoniecz])
* do not remove address field in some obscure cases ([#2417], thanks [@matkoniecz])
* yet another attempt to find more clear label for maxweightrating ([#2427], thanks [@matkoniecz])

[#2415]: https://github.com/openstreetmap/id-tagging-schema/pull/2415
[#2417]: https://github.com/openstreetmap/id-tagging-schema/pull/2417
[#2427]: https://github.com/openstreetmap/id-tagging-schema/pull/2427


# 6.19.1
##### 2026-Jul-06

* update translations


# 6.19.0
##### 2026-Jul-06

#### New Presets

* Add preset for `amenity=traffic_park` ([#2066], thanks [@ashree2118])
* Created separate preset for sushi fast foods ([#2323], thanks [@fibonacci-matrix])
* Don't suggest sport=motor for `highway=raceway`, create dedicated preset for `highway=raceway` without specified sport ([#2367], thanks [@matkoniecz])
* Add preset for `boundary=protected_area` ([#2244], thanks [@k-yle])
* Added Indian Fast Food and expanded Indian Restaurant presets ([#2118], thanks [@Naveena11-cmd])
* Flower vending machine (preset and `vending=` value) ([#2334], thanks [@fibonacci-matrix])
* Drinking water vending machines ([#2322], thanks [@fibonacci-matrix])

#### New and Changed Fields

* `amenity=trolley_bay` - remove capacity field ([#2401], thanks [@matkoniecz])
* remove capacity from `man_made=dovecote` ([#2402], thanks [@matkoniecz])
* use different placeholder for capacity, more fitting for more presets ([#2397], thanks [@matkoniecz])
* support Gunshot Detector ([#2275], thanks [@matkoniecz])
* `typeCombo` -> `combo`, to prevent useless `=yes` values (more cases) ([#2410], thanks [@matkoniecz])
* Add `maxweightrating` in France (in future may be tweaked to allow `maxweightrating=` outside France) ([#1986], thanks [@ashree2118])
* `typeCombo` -> `combo`, to prevent useless `=yes` values ([#2369], thanks [@matkoniecz])
* Add Planet include to exclude-only `locationSets` (temporary workaround) ([#2381], thanks [@nathanpixodeo])
* remove `capacity=` from `amenity=give_box` as unclear and not used and not documented ([#2398], thanks [@matkoniecz])
* code review changes for `protect_class` ([#2376], thanks [@k-yle])
* `typeCombo` -> `combo` - fix `trade=yes` appearing when user tries to cancel editing ([#2362], thanks [@matkoniecz])
* Clarify assumed no state for crossing islands ([#2324], thanks [@KTibow])
* Add `cuisine=austrian` ([#2264], thanks [@cuatim])
* Remove `aerialway/capacity` field from "Goods Aerialway" preset" (field was specified as people per hour) ([#2364], thanks [@Geo-2695])
* Added translatable key for `vending=bottle_return` ([#2342], thanks [@fibonacci-matrix])
* Flower vending machine (preset and `vending` value) ([#2334], thanks [@fibonacci-matrix])
* Reordering `bridge_combo` option values according to taginfo count ([#2325], thanks [@BrianMacIntosh])

#### Changed Presets

* Add incline to `living_street` more fields ([#2421], thanks [@RudyTheDev])
* add "bike rack" term to `amenity=bicycle_parking` ([#2371], thanks [@matkoniecz])
* add `support` as moreField in `information=guidepost` ([#2390], thanks [@matkoniecz])
* clarify that `railway=abandoned` must have visible remains, with "Visible Railway Track Remnants" as a new label ([#2329], thanks [@matkoniecz])
* "plumbing" should find `craft=plumber` ([#2355], thanks [@matkoniecz])
* add some obvious terms to `office=estate_agent` ([#2359], thanks [@matkoniecz])
* add address as moreField to `landuse=residential`, restores address display for `landuse=residential` from NSI ([#2373], thanks [@matkoniecz])
* add term to capacity field ([#2370], thanks [@matkoniecz])
* use breakwater icon also for `man_made=groyne` ([#2365], thanks [@matkoniecz])
* code review changes for `protect_class` ([#2376], thanks [@k-yle])
* Make `shop=florist` match on "flowers" ([#2340], thanks [@matkoniecz])
* Add "bike parts" as term to Bike Shop preset ([#2005], thanks [@matkoniecz])
* new icon for `building=outbuilding` ([#2349], thanks [@matkoniecz])
* reorder some entries as demanded by linter ([#2366], thanks [@matkoniecz])
* Change addr: neighbourhood placeholder to English (US) spelling, change takeaway to takeout to use English (US) ([#2358], thanks [@mugdhachalla])
* Change 'brewery' field label to title case (Sold Beer Brands) ([#2356], thanks [@BrianMacIntosh])
* Implementing icons from Roentgen 0.16.0 ([#2353], thanks [@BrianMacIntosh])
* Added Indian Fast Food and expanded Indian Restaurant presets ([#2118], thanks [@Naveena11-cmd])
* Allow building fields for Manor and allow address field on Castle presets ([#2338], thanks [@tyrasd])
* Replace missing icons: `temaki-pump-manual`, `roentgen-telescope-radio` ([#2335], thanks [@baltpeter])
* Prioritize peak preset slightly over related presets for double-tagged features ([#2331], thanks [@tyrasd])

#### Deprecated Tags

* remove `levels` -> `building:levels` suggestion ([#2378], thanks [@joelkoen])
[#2378]: https://github.com/openstreetmap/id-tagging-schema/pull/2378

#### Bug Fixes

* Add incline to `living_street` more fields ([#2421], thanks [@RudyTheDev])
* `typeCombo` -> `combo`, to prevent useless =yes values (more cases) ([#2410], thanks [@matkoniecz])
* `typeCombo` -> `combo`, to prevent useless =yes values ([#2369], thanks [@matkoniecz])
* add address as `moreField` to `landuse=residential`, restores address display for `landuse=residential` from NSI ([#2373], thanks [@matkoniecz])
* Don't suggest `sport=motor` for `highway=raceway`, create dedicated preset for `highway=raceway` without specified sport ([#2367], thanks [@matkoniecz])
* Add Planet include to exclude-only `locationSets` (temporary workaround) ([#2381], thanks [@nathanpixodeo])
* remove capacity= from amenity\_give box as unclear and not used and not documented ([#2398], thanks [@matkoniecz])
* remove `levels` -> `building:levels` suggestion ([#2378], thanks [@joelkoen])
* typeCombo -> combo - fix `trade=yes` appearing when user tries to cancel editing ([#2362], thanks [@matkoniecz])
* Remove `aerialway/capacity` field from "Goods Aerialway" preset" (field was specified as people per hour) ([#2364], thanks [@Geo-2695])


#### Documentation and Other Changes

* drop no longer needed `FORCE_JAVASCRIPT_ACTIONS_TO_NODE24` ([#2420], thanks [@matkoniecz])
* Tagging Schema Browser: Add compare view as alpha link to preview-comment ([#2413], thanks @tordans)
* Netlify preview: Add CORS for iD Staging deploy ([#2412], thanks @tordans)
* Record basic info what tagging schema is ([#2289], thanks [@matkoniecz])
* Record new OSMF funding for work by matkoniecz (Mateusz Konieczny) ([#2348], thanks [@matkoniecz])
* Netlify preview: Add CORS ([#2328], thanks @tordans)
* Clarify on usage count necessary for tag to be established ([#2153], thanks [@matkoniecz])

[#1986]: https://github.com/openstreetmap/id-tagging-schema/pull/1986
[#2005]: https://github.com/openstreetmap/id-tagging-schema/pull/2005
[#2066]: https://github.com/openstreetmap/id-tagging-schema/pull/2066
[#2118]: https://github.com/openstreetmap/id-tagging-schema/pull/2118
[#2118]: https://github.com/openstreetmap/id-tagging-schema/pull/2118
[#2153]: https://github.com/openstreetmap/id-tagging-schema/pull/2153
[#2244]: https://github.com/openstreetmap/id-tagging-schema/pull/2244
[#2264]: https://github.com/openstreetmap/id-tagging-schema/pull/2264
[#2275]: https://github.com/openstreetmap/id-tagging-schema/pull/2275
[#2289]: https://github.com/openstreetmap/id-tagging-schema/pull/2289
[#2322]: https://github.com/openstreetmap/id-tagging-schema/pull/2322
[#2323]: https://github.com/openstreetmap/id-tagging-schema/pull/2323
[#2324]: https://github.com/openstreetmap/id-tagging-schema/pull/2324
[#2325]: https://github.com/openstreetmap/id-tagging-schema/pull/2325
[#2328]: https://github.com/openstreetmap/id-tagging-schema/pull/2328
[#2329]: https://github.com/openstreetmap/id-tagging-schema/pull/2329
[#2331]: https://github.com/openstreetmap/id-tagging-schema/pull/2331
[#2334]: https://github.com/openstreetmap/id-tagging-schema/pull/2334
[#2335]: https://github.com/openstreetmap/id-tagging-schema/pull/2335
[#2338]: https://github.com/openstreetmap/id-tagging-schema/pull/2338
[#2340]: https://github.com/openstreetmap/id-tagging-schema/pull/2340
[#2342]: https://github.com/openstreetmap/id-tagging-schema/pull/2342
[#2348]: https://github.com/openstreetmap/id-tagging-schema/pull/2348
[#2349]: https://github.com/openstreetmap/id-tagging-schema/pull/2349
[#2353]: https://github.com/openstreetmap/id-tagging-schema/pull/2353
[#2355]: https://github.com/openstreetmap/id-tagging-schema/pull/2355
[#2356]: https://github.com/openstreetmap/id-tagging-schema/pull/2356
[#2358]: https://github.com/openstreetmap/id-tagging-schema/pull/2358
[#2359]: https://github.com/openstreetmap/id-tagging-schema/pull/2359
[#2362]: https://github.com/openstreetmap/id-tagging-schema/pull/2362
[#2362]: https://github.com/openstreetmap/id-tagging-schema/pull/2362
[#2364]: https://github.com/openstreetmap/id-tagging-schema/pull/2364
[#2365]: https://github.com/openstreetmap/id-tagging-schema/pull/2365
[#2366]: https://github.com/openstreetmap/id-tagging-schema/pull/2366
[#2367]: https://github.com/openstreetmap/id-tagging-schema/pull/2367
[#2369]: https://github.com/openstreetmap/id-tagging-schema/pull/2369
[#2369]: https://github.com/openstreetmap/id-tagging-schema/pull/2369
[#2370]: https://github.com/openstreetmap/id-tagging-schema/pull/2370
[#2371]: https://github.com/openstreetmap/id-tagging-schema/pull/2371
[#2373]: https://github.com/openstreetmap/id-tagging-schema/pull/2373
[#2373]: https://github.com/openstreetmap/id-tagging-schema/pull/2373
[#2376]: https://github.com/openstreetmap/id-tagging-schema/pull/2376
[#2378]: https://github.com/openstreetmap/id-tagging-schema/pull/2378
[#2381]: https://github.com/openstreetmap/id-tagging-schema/pull/2381
[#2390]: https://github.com/openstreetmap/id-tagging-schema/pull/2390
[#2397]: https://github.com/openstreetmap/id-tagging-schema/pull/2397
[#2398]: https://github.com/openstreetmap/id-tagging-schema/pull/2398
[#2398]: https://github.com/openstreetmap/id-tagging-schema/pull/2398
[#2401]: https://github.com/openstreetmap/id-tagging-schema/pull/2401
[#2402]: https://github.com/openstreetmap/id-tagging-schema/pull/2402
[#2410]: https://github.com/openstreetmap/id-tagging-schema/pull/2410
[#2412]: https://github.com/openstreetmap/id-tagging-schema/pull/2412
[#2413]: https://github.com/openstreetmap/id-tagging-schema/pull/2413
[#2420]: https://github.com/openstreetmap/id-tagging-schema/pull/2420
[#2421]: https://github.com/openstreetmap/id-tagging-schema/pull/2421

[@fibonacci-matrix]: https://github.com/fibonacci-matrix
[@Naveena11-cmd]: https://github.com/Naveena11-cmd
[@mugdhachalla]: https://github.com/mugdhachalla
[@joelkoen]: https://github.com/joelkoen
[@nathanpixodeo]: https://github.com/nathanpixodeo
[@KTibow]: https://github.com/KTibow
[@baltpeter]: https://github.com/baltpeter


# 6.18.0
##### 2026-Jun-12

#### New Presets

* added highway=hitchhiking preset ([#1705], thanks [@paulklie])
* Add dedicated preset for shelter\_type=field\_shelter (Resolves #851) ([#2065], thanks [@ashree2118])

#### New and Changed Fields

* more logical detailed tunnel values order ([#2287], thanks [@matkoniecz])
* Change `organic` field from combo to radio ([#2279], thanks [@FloEdelmann])
* Change `internet_access:fee` field from combo to radio ([#2262], thanks [@FloEdelmann])
* Change `aerialway:access` fields from combo to radio ([#2266], thanks [@FloEdelmann])
* Add `no` option to `aerialway:access` fields ([#2273], thanks [@FloEdelmann])
* Change `dog_yes` field from combo to radio ([#2265], thanks [@FloEdelmann])
* Change `second_hand` field from combo to radio ([#2260], thanks [@FloEdelmann])
* Change `survey_point:purpose` field from combo to radio ([#2263], thanks [@FloEdelmann])
* Change `railway:turnout_side` field from combo to radio ([#2267], thanks [@FloEdelmann])
* Change `plant:method` (hydro) field from combo to radio ([#2270], thanks [@FloEdelmann])
* Change `structure_power` field from combo to radio ([#2261], thanks [@FloEdelmann])
* Change `generator:method` (hydro) field from combo to radio ([#2269], thanks [@FloEdelmann])
* Change `baby_feeding` field from combo to radio ([#2259], thanks [@FloEdelmann])
* Change `ramp` field from combo to radio ([#2257], thanks [@FloEdelmann])
* Change `takeaway` field from combo to radio ([#2256], thanks [@FloEdelmann])
* Change `lift_gate:type` field from combo to radio ([#2253], thanks [@FloEdelmann])
* Remove `autoSuggestions`/`customValues` from radio fields ([#2251], thanks [@FloEdelmann])
* Add field for `content` tag to `man_made=silo` preset ([#2025], thanks [@matkoniecz])
* Add strings for `Content` field, add some new values ([#2241], thanks [@Geo-2695])
* make social media fields support URLs and usernames ([#2233], thanks [@k-yle])

#### Changed Presets

* Hooking up new icons from Roentgen 0.15.0 ([#2319], thanks [@BrianMacIntosh])
* Add field for `content` tag to `man_made=silo` preset ([#2025], thanks [@matkoniecz])
* Change icon of  `railway=station` preset ([#2311], thanks [@Geo-2695])

#### Regional Presets and Fields

* added highway=hitchhiking preset ([#1705], thanks [@paulklie])

#### Dependencies

* Bump actions/checkout from 6.0.2 to 6.0.3 in the github-actions group ([#2308])
* Bump release-drafter/release-drafter from 7.3.0 to 7.3.1 in the github-actions group ([#2292])
* Bump release-drafter/release-drafter from 7.2.1 to 7.3.0 in the github-actions group across 1 directory ([#2258])

[#1705]: https://github.com/openstreetmap/id-tagging-schema/pull/1705
[#2025]: https://github.com/openstreetmap/id-tagging-schema/pull/2025
[#2065]: https://github.com/openstreetmap/id-tagging-schema/pull/2065
[#2233]: https://github.com/openstreetmap/id-tagging-schema/pull/2233
[#2241]: https://github.com/openstreetmap/id-tagging-schema/pull/2241
[#2251]: https://github.com/openstreetmap/id-tagging-schema/pull/2251
[#2253]: https://github.com/openstreetmap/id-tagging-schema/pull/2253
[#2256]: https://github.com/openstreetmap/id-tagging-schema/pull/2256
[#2257]: https://github.com/openstreetmap/id-tagging-schema/pull/2257
[#2258]: https://github.com/openstreetmap/id-tagging-schema/pull/2258
[#2259]: https://github.com/openstreetmap/id-tagging-schema/pull/2259
[#2260]: https://github.com/openstreetmap/id-tagging-schema/pull/2260
[#2261]: https://github.com/openstreetmap/id-tagging-schema/pull/2261
[#2262]: https://github.com/openstreetmap/id-tagging-schema/pull/2262
[#2263]: https://github.com/openstreetmap/id-tagging-schema/pull/2263
[#2265]: https://github.com/openstreetmap/id-tagging-schema/pull/2265
[#2266]: https://github.com/openstreetmap/id-tagging-schema/pull/2266
[#2267]: https://github.com/openstreetmap/id-tagging-schema/pull/2267
[#2269]: https://github.com/openstreetmap/id-tagging-schema/pull/2269
[#2270]: https://github.com/openstreetmap/id-tagging-schema/pull/2270
[#2273]: https://github.com/openstreetmap/id-tagging-schema/pull/2273
[#2279]: https://github.com/openstreetmap/id-tagging-schema/pull/2279
[#2287]: https://github.com/openstreetmap/id-tagging-schema/pull/2287
[#2292]: https://github.com/openstreetmap/id-tagging-schema/pull/2292
[#2308]: https://github.com/openstreetmap/id-tagging-schema/pull/2308
[#2311]: https://github.com/openstreetmap/id-tagging-schema/pull/2311
[#2319]: https://github.com/openstreetmap/id-tagging-schema/pull/2319
[@BrianMacIntosh]: https://github.com/BrianMacIntosh


# 6.17.0
##### 2026-May-11

#### New Presets

* Add day care preset ([#1862], thanks [@tiptoptom])
* Add Barracks Building as a value for building type dropdown ([#2171], thanks [@ak8abhinay])
* Add hidden preset for `shop=ice_cream` referencing `amenity=ice_cream` ([#2195], thanks [@matkoniecz])
* Add preset for `leisure=summer_camp` ([#2000], thanks [@ashree2118])
* Add `disused:aeroway=*` preset ([#2139], thanks [@Geo-2695])
* Add preset for `man_made=geoglyph` ([#2062], thanks [@ak8abhinay])

#### New and Changed Fields

* Remove `maxweight` field from `man_made=bridge` ([#2009], thanks [@matkoniecz])
* Add support for `building=supermarket` in value dropdown ([#2187], thanks [@matkoniecz])
* Add "pickleball" as value to Sports field ([#2196], thanks [@tyrasd])
* Add indoor_seating field as yes/no boolean, add seating fields to bakeries as moreFields ([#1984], thanks [@codeinabox])
* Add `food=` field to pub and bar presets ([#2078], thanks [@ak8abhinay])

#### Changed Presets

 * Add "log" as term for fallen tree `barrier=log` preset ([#2240], thanks [@RudyTheDev])
 * Reorder known field values to match TagInfo usage count instead of alphabetical ([#2235], thanks [@RudyTheDev])
 * Add Barracks Building as a value for building type dropdown ([#2171], thanks [@ak8abhinay])
 * Increase matchScore for non-link `highway=` with `_link` variant ([#2200], thanks [@matkoniecz])
 * Try more unique abstract icon for enforcement relations ([#2146], thanks [@matkoniecz])
 * Keep terms in order ([#2205], thanks [@matkoniecz])
 * Add `parking:` tags for `highway=trunk` ([#2163], thanks [@matkoniecz])
 * Add "food truck" as `amenity=fast_food` term ([#2143], thanks [@matkoniecz])
 * `shop=travel_agency` - add "tours" terms ([#2155], thanks [@matkoniecz])
 * Move `volcano:status` field to radio type ([#2175], thanks [@matkoniecz])
 * Add `trolley_wire` for `highway=trunk` and `trunk_link` ([#2170], thanks [@matkoniecz])
 * Userproof `monitoring_station` (add "weather station" search term) ([#2179], thanks [@matkoniecz])
 * Move diplomatic field to radio type ([#2174], thanks [@matkoniecz])
 * Use `temaki-sail` icon for sailmaker ([#2168], thanks [@matkoniecz])
 * Make "retirement home" find something, some extra terms ([#2157], thanks [@matkoniecz])
 * Add more denominations as search terms to Christian place_of_worship ([#2172], thanks [@michaelblyons])
 * Add terms to `archaeological_site` preset ([#2158], thanks [@danieldegroot2])
 * Add `operator` moreField to POIs ([#2114], thanks [@gy-mate])
 * Add `tunnel_tube` icon also to `playground=` dropdown ([#2167], thanks [@matkoniecz])
 * Tweak order of options lists for various fields ([#2239])

#### Bug Fixes

* Stop to suggest or to automatically add `surface=wood` to `bridge=boardwalk` ([#2229], thanks [@matkoniecz])
* Add missing colon in tag key of `plant:output` multiCombo field ([#2186], thanks [@tyrasd])

#### Documentation and Other Changes

* Discourage reporting issues by commenting in closed PRs ([#2217], thanks [@matkoniecz])
* Note @matkoniecz's grant was completed and further contributions are done as an unpaid volunteer again ([#2210], thanks [@matkoniecz])
* Deemphasize proposal process in guidelines ([#2151], thanks [@matkoniecz])

[#1862]: https://github.com/openstreetmap/id-tagging-schema/pull/1862
[#1984]: https://github.com/openstreetmap/id-tagging-schema/pull/1984
[#2000]: https://github.com/openstreetmap/id-tagging-schema/pull/2000
[#2009]: https://github.com/openstreetmap/id-tagging-schema/pull/2009
[#2062]: https://github.com/openstreetmap/id-tagging-schema/pull/2062
[#2078]: https://github.com/openstreetmap/id-tagging-schema/pull/2078
[#2114]: https://github.com/openstreetmap/id-tagging-schema/pull/2114
[#2139]: https://github.com/openstreetmap/id-tagging-schema/pull/2139
[#2143]: https://github.com/openstreetmap/id-tagging-schema/pull/2143
[#2146]: https://github.com/openstreetmap/id-tagging-schema/pull/2146
[#2151]: https://github.com/openstreetmap/id-tagging-schema/pull/2151
[#2155]: https://github.com/openstreetmap/id-tagging-schema/pull/2155
[#2157]: https://github.com/openstreetmap/id-tagging-schema/pull/2157
[#2158]: https://github.com/openstreetmap/id-tagging-schema/pull/2158
[#2163]: https://github.com/openstreetmap/id-tagging-schema/pull/2163
[#2167]: https://github.com/openstreetmap/id-tagging-schema/pull/2167
[#2168]: https://github.com/openstreetmap/id-tagging-schema/pull/2168
[#2170]: https://github.com/openstreetmap/id-tagging-schema/pull/2170
[#2171]: https://github.com/openstreetmap/id-tagging-schema/pull/2171
[#2171]: https://github.com/openstreetmap/id-tagging-schema/pull/2171
[#2172]: https://github.com/openstreetmap/id-tagging-schema/pull/2172
[#2174]: https://github.com/openstreetmap/id-tagging-schema/pull/2174
[#2175]: https://github.com/openstreetmap/id-tagging-schema/pull/2175
[#2179]: https://github.com/openstreetmap/id-tagging-schema/pull/2179
[#2186]: https://github.com/openstreetmap/id-tagging-schema/pull/2186
[#2187]: https://github.com/openstreetmap/id-tagging-schema/pull/2187
[#2195]: https://github.com/openstreetmap/id-tagging-schema/pull/2195
[#2196]: https://github.com/openstreetmap/id-tagging-schema/pull/2196
[#2200]: https://github.com/openstreetmap/id-tagging-schema/pull/2200
[#2205]: https://github.com/openstreetmap/id-tagging-schema/pull/2205
[#2210]: https://github.com/openstreetmap/id-tagging-schema/pull/2210
[#2217]: https://github.com/openstreetmap/id-tagging-schema/pull/2217
[#2229]: https://github.com/openstreetmap/id-tagging-schema/pull/2229
[#2235]: https://github.com/openstreetmap/id-tagging-schema/pull/2235
[#2239]: https://github.com/openstreetmap/id-tagging-schema/pull/2239
[#2240]: https://github.com/openstreetmap/id-tagging-schema/pull/2240
[@Geo-2695]: https://github.com/Geo-2695
[@RudyTheDev]: https://github.com/RudyTheDev
[@michaelblyons]: https://github.com/@michaelblyons


# 6.16.0
##### 2026-Apr-08

#### New Presets

* create hidden `building=glasshouse` referencing `building=greenhouse` ([#2104], thanks [@matkoniecz])
* Piercing Studio and `piercing` field for tattoo parlors ([#2004], thanks [@cuatim])
* Add preset for `amenity=kitchen` (#1631) ([#1993], thanks [@ashree2118])
* Add preset for `natural=arete` ([#2024], thanks [@ashree2118])
* Add preset for advertising sign ([#2063], thanks [@ak8abhinay])

#### New and Changed Fields

* Change `direction_vertex_dual` field to type 'radio' ([#2109], thanks [@matkoniecz])
* Omit `religion=none` from suggested options of religion field for places of worship ([#1940], thanks [@ak8abhinay])
* Adding "sport" field for `leisure=bowling_alley` (#1973) ([#1974], thanks [@petercooperjr])
* Piercing Studio and `piercing` field for tattoo parlors ([#2004], thanks [@cuatim])
* Add `cuisine=british` support (more than 500 uses) ([#2022], thanks [@matkoniecz])
* `mini_roundabout`: deemphasize direction= field ([#2117], thanks [@matkoniecz])
* 'combo' to 'radio' type in more fields ([#2116], thanks [@matkoniecz])
* Add 'Unspecified Building Type' for `building=yes` ([#2085], thanks [@matkoniecz])
* Try radio selector for Direction fields ([#2081], thanks [@matkoniecz])
* Add dedicated surface field for sport pitches ([#2079], thanks [@Ambuj123554])

#### Changed Presets

* add "bathroom fixtures" as search term to `shop=bathroom_furnishing` ([#2144], thanks [@matkoniecz])
* Switch `incline_steps` to radio field ([#2141], thanks [@matkoniecz])
* Make generic playground equipment searchable ([#2138], thanks [@matkoniecz])
* use tunnel icon for `playground=tunnel_tube` ([#2134], thanks [@matkoniecz])
* Use two hands icon for `shop=second_hand` ([#2133], thanks [@matkoniecz])
* Express sub-preset relation in file structure ([#2077], thanks [@matkoniecz])
* Add `min_age` to escape room and trampoline park moreFields ([#2125], thanks [@ivanfang-dev])
* fix `parking=sheds` description ([#2130], thanks [@matkoniecz])
* Use dedicated motorcycle parking icon ([#2099], thanks [@ak8abhinay])
* Use multiple people icon for Coworking Space ([#2064], thanks [@matkoniecz])
* less generic icon for tailings ponds - thanks to [@enzet] for an icon ([#2087], thanks [@matkoniecz])
* Add 'Unspecified Building Type' for `building=yes` ([#2085], thanks [@matkoniecz])
* Add icons to `playground=*` field ([#2120], thanks [@tordans])
* Use dedicated geyser icon for geyser preset - thanks to [@quincylvania] for an icon ([#2098], thanks [@ak8abhinay])
* Add `ref` field to `railway=derail` ([#2108], thanks [@gy-mate])
* Make more clear that `building_area` may not need building value to be filled ([#1970], thanks [@matkoniecz])
* Add floating dock terms to `dock.json` ([#1997], thanks [@matkoniecz])
* not every bunker is a building ([#1995], thanks [@matkoniecz])
* make glasshouse search find greenhouse ([#2101], thanks [@matkoniecz])
* less generic icon for `shop=nuts` - thanks to [@enzet] for an icon ([#2090], thanks [@matkoniecz])
* less generic icon for `barrier=log` - thanks to [@enzet] for an icon ([#2088], thanks [@matkoniecz])
* less generic icon for `building=service` - thanks to [@enzet] for an icon ([#2089], thanks [@matkoniecz])
* less generic icon for `shop=wigs` - thanks to [@enzet] for an icon ([#2091], thanks [@matkoniecz])
* cycleway and sidewalk - `moreFields` `highway=trunk_link` ([#2106], thanks [@matkoniecz])
* cycleway and sidewalk - to `moreFields` of `highway=trunk` ([#2105], thanks [@matkoniecz])
* add cycleway as an optional field to service roads ([#2102], thanks [@matkoniecz])
* Add 'art museum' search term to Museum preset ([#2073], thanks [@Kayd-06])
* Change `shop=outpost` icon from generic to more unique one ([#2040], thanks [@matkoniecz])
* use dedicated icon for sit-up station ([#2071], thanks [@matkoniecz])
* Add "dry cleaning" term to dry cleaner ([#1962], thanks [@matkoniecz])
* Change `office=guide` icon from 'maki-suitcase' to 'temaki-briefcase-info' ([#2058], thanks [@matkoniecz])
* bottle return vending machine gets bottle-specific icon ([#2059], thanks [@matkoniecz])
* sort, lowerscase terms ([#2076], thanks [@matkoniecz])
* inherit properties from `office=coworking` to `amenity=coworking_space` ([#2075], thanks [@matkoniecz])
* make aerialway osmism searchable ([#1966], thanks [@matkoniecz])
* Add christian denomination search terms to improve preset discoverability ([#2028], thanks [@Ambuj123554])
* Add "sex therapist" to `healthcare=counselling` terms ([#1961], thanks [@matkoniecz])
* Use dedicated hotpot icon - thanks to [@novolife] for the icon ([#2060], thanks [@matkoniecz])

#### Documentation and Other Changes

* Remove copyright year in `LICENSE.md` ([#2111], thanks [@matkoniecz])
* fix fixing typo ([#2112], thanks [@matkoniecz])

#### Dependencies

* Bump the github-actions group across 1 directory with 2 updates ([#2094])

[#1940]: https://github.com/openstreetmap/id-tagging-schema/pull/1940
[#1961]: https://github.com/openstreetmap/id-tagging-schema/pull/1961
[#1962]: https://github.com/openstreetmap/id-tagging-schema/pull/1962
[#1966]: https://github.com/openstreetmap/id-tagging-schema/pull/1966
[#1970]: https://github.com/openstreetmap/id-tagging-schema/pull/1970
[#1974]: https://github.com/openstreetmap/id-tagging-schema/pull/1974
[#1993]: https://github.com/openstreetmap/id-tagging-schema/pull/1993
[#1995]: https://github.com/openstreetmap/id-tagging-schema/pull/1995
[#1997]: https://github.com/openstreetmap/id-tagging-schema/pull/1997
[#2004]: https://github.com/openstreetmap/id-tagging-schema/pull/2004
[#2004]: https://github.com/openstreetmap/id-tagging-schema/pull/2004
[#2022]: https://github.com/openstreetmap/id-tagging-schema/pull/2022
[#2024]: https://github.com/openstreetmap/id-tagging-schema/pull/2024
[#2028]: https://github.com/openstreetmap/id-tagging-schema/pull/2028
[#2040]: https://github.com/openstreetmap/id-tagging-schema/pull/2040
[#2058]: https://github.com/openstreetmap/id-tagging-schema/pull/2058
[#2059]: https://github.com/openstreetmap/id-tagging-schema/pull/2059
[#2060]: https://github.com/openstreetmap/id-tagging-schema/pull/2060
[#2063]: https://github.com/openstreetmap/id-tagging-schema/pull/2063
[#2064]: https://github.com/openstreetmap/id-tagging-schema/pull/2064
[#2071]: https://github.com/openstreetmap/id-tagging-schema/pull/2071
[#2073]: https://github.com/openstreetmap/id-tagging-schema/pull/2073
[#2075]: https://github.com/openstreetmap/id-tagging-schema/pull/2075
[#2076]: https://github.com/openstreetmap/id-tagging-schema/pull/2076
[#2077]: https://github.com/openstreetmap/id-tagging-schema/pull/2077
[#2079]: https://github.com/openstreetmap/id-tagging-schema/pull/2079
[#2081]: https://github.com/openstreetmap/id-tagging-schema/pull/2081
[#2085]: https://github.com/openstreetmap/id-tagging-schema/pull/2085
[#2085]: https://github.com/openstreetmap/id-tagging-schema/pull/2085
[#2087]: https://github.com/openstreetmap/id-tagging-schema/pull/2087
[#2088]: https://github.com/openstreetmap/id-tagging-schema/pull/2088
[#2089]: https://github.com/openstreetmap/id-tagging-schema/pull/2089
[#2090]: https://github.com/openstreetmap/id-tagging-schema/pull/2090
[#2091]: https://github.com/openstreetmap/id-tagging-schema/pull/2091
[#2098]: https://github.com/openstreetmap/id-tagging-schema/pull/2098
[#2099]: https://github.com/openstreetmap/id-tagging-schema/pull/2099
[#2101]: https://github.com/openstreetmap/id-tagging-schema/pull/2101
[#2102]: https://github.com/openstreetmap/id-tagging-schema/pull/2102
[#2104]: https://github.com/openstreetmap/id-tagging-schema/pull/2104
[#2105]: https://github.com/openstreetmap/id-tagging-schema/pull/2105
[#2106]: https://github.com/openstreetmap/id-tagging-schema/pull/2106
[#2108]: https://github.com/openstreetmap/id-tagging-schema/pull/2108
[#2109]: https://github.com/openstreetmap/id-tagging-schema/pull/2109
[#2116]: https://github.com/openstreetmap/id-tagging-schema/pull/2116
[#2117]: https://github.com/openstreetmap/id-tagging-schema/pull/2117
[#2120]: https://github.com/openstreetmap/id-tagging-schema/pull/2120
[#2125]: https://github.com/openstreetmap/id-tagging-schema/pull/2125
[#2130]: https://github.com/openstreetmap/id-tagging-schema/pull/2130
[#2133]: https://github.com/openstreetmap/id-tagging-schema/pull/2133
[#2134]: https://github.com/openstreetmap/id-tagging-schema/pull/2134
[#2138]: https://github.com/openstreetmap/id-tagging-schema/pull/2138
[#2141]: https://github.com/openstreetmap/id-tagging-schema/pull/2141
[#2144]: https://github.com/openstreetmap/id-tagging-schema/pull/2144
[@petercooperjr]: https://github.com/petercooperjr
[@Ambuj123554]: https://github.com/Ambuj123554
[@ivanfang-dev]: https://github.com/ivanfang-dev
[@Kayd-06]: https://github.com/Kayd-06
[@enzet]: https://github.com/enzet


# 6.15.0
##### 2026-Mar-15

#### New Presets

* Add horse walker preset (`animal=horse_walker`) ([#1857], thanks [@Hufkratzer])
* Add preset for a Biathlon Range ([#1938], thanks [@olafkryus])

#### New and Changed Fields

* Add `cuisine=ethiopian` support (more than 500 uses) ([#1952], thanks [@matkoniecz])
* Fix broken override moreFields in tea.json ([#2019], thanks [@matkoniecz])
* Add field `sidewalk` on `highway` presets ([#1507], thanks [@tordans])
* Add `group_only=*` field and don't ask for `guest_house=*` on tourism=hostel ([#1343], thanks [@tiptoptom])
* Add `contact:instagram` field for POIs ([#1019], thanks [@sbraz])
* Add `tee` field to `disc_golf:tee` ([#1653], thanks [@Shrinks99])
* Add strings for `flag:type` ([#1899], thanks [@1ec5])
* add `hazard=*` tag for highways ([#1776], thanks [@aaei924])

#### Changed Presets

* try using more fitting and unique icon for building=allotment\_house ([#2035], thanks [@matkoniecz])
* Change waterfall icon to 'roentgen-waterfall' ([#2042], thanks [@matkoniecz])
* Use fontawesome's water icon for Mud ([#2043], thanks [@matkoniecz])
* Use more unique icon for covered reservoir. ([#2046], thanks [@matkoniecz])
* Improve terms of "adult entertainment" presets ([#2027], thanks [@matkoniecz])
* fix spelling of terms of toilet preset ([#2029], thanks [@matkoniecz])
* Add term to mosque preset ([#2031], thanks [@sanatsathaye])
* Use fas-jar icon for honey shop preset ([#2033], thanks [@ak8abhinay])
* Use `roentgen-building_construction` icon for building construction preset ([#2034], thanks [@ak8abhinay])
* Add support field to memorial plaque preset (Resolves [#1381]) ([#2015], thanks [@ashree2118])
* Use temaki icons for pickleball, foosball ([#2021], thanks [@tjasz])
* Add missing inheritance in moreFields ([#2020], thanks [@matkoniecz])
* Add `opening_hours` moreField to `landuse=cemetery` ([#2001], thanks [@gy-mate])
* Provide text for addr:door ([#2008], thanks [@Vectorial1024])
* Show access field on amenity=shelter if tagged ([#887]) ([#1967], thanks [@ashree2118])
* Replace misleading icon for tourism=viewpoint with new temaki-viewpoint ([#1964], thanks [@ak8abhinay])
* Add `group_only=*` field and don't ask for `guest_house=*` on tourism=hostel ([#1343], thanks [@tiptoptom])
* Rename High Jump Pit to High Jump Area for mapping accuracy ([#1948], thanks [@ak8abhinay])
* Add 'chimney cake' to pastry terms ([#1953], thanks [@matkoniecz])
* Add recycle to terms for recycling centre and container ([#1941], thanks [@simonpoole])
* Fix Roentgen icon naming mismatch for radio telescope ([#1920], thanks [@ak8abhinay])
* Add "traffic calming" to all traffic calming preset search terms ([#1905], thanks [@FloEdelmann])
* Add more terms to non-food amenity presets ([#1909], thanks [@FloEdelmann])
* Add more terms to food amenity presets ([#1908], thanks [@FloEdelmann])
* Add more terms to tourism presets ([#1907], thanks [@FloEdelmann])
* Add more terms to shop presets ([#1906], thanks [@FloEdelmann])
* More terms ([#1892], thanks [@matkoniecz])
* extended fields to caravan\_site ([#1885], thanks [@paulklie])
* Add some new terms to make finding preset entries easier. ([#1888], thanks [@matkoniecz])
* Sort preset terms ([#1891], thanks [@FloEdelmann])
* Adding field `location` to existing solar panel preset ([#1808], thanks [@git-tgo])
* Add translatable labels for address components ([#1788]) ([#1870], thanks [@bryceco])
* Pad slashes in names with spaces ([#1817], thanks [@FloEdelmann])

#### Deprecated Tags

* Stop deprecating landuse=basin ([#1804]) ([#1955], thanks [@ashree2118])

#### Documentation and Other Changes

* make GitHub recognise that this repo contains mostly JSON, not JS ([#1989], thanks [@k-yle])
* Fix: cross-platform compatibility for npm run lint on Windows ([#1969], thanks [@piyushduebycse])
* update Mateusz status and mention OpenStreetMap Foundation role ([#1949])
* remove unused spellcheck exception; sort words ([#1915], thanks [@matkoniecz])

[#887]: https://github.com/openstreetmap/id-tagging-schema/issues/887
[#1019]: https://github.com/openstreetmap/id-tagging-schema/pull/1019
[#1343]: https://github.com/openstreetmap/id-tagging-schema/pull/1343
[#1381]: https://github.com/openstreetmap/id-tagging-schema/issues/1381
[#1507]: https://github.com/openstreetmap/id-tagging-schema/pull/1507
[#1653]: https://github.com/openstreetmap/id-tagging-schema/pull/1653
[#1776]: https://github.com/openstreetmap/id-tagging-schema/pull/1776
[#1788]: https://github.com/openstreetmap/id-tagging-schema/issues/1788
[#1804]: https://github.com/openstreetmap/id-tagging-schema/issues/1804
[#1808]: https://github.com/openstreetmap/id-tagging-schema/pull/1808
[#1817]: https://github.com/openstreetmap/id-tagging-schema/pull/1817
[#1857]: https://github.com/openstreetmap/id-tagging-schema/pull/1857
[#1870]: https://github.com/openstreetmap/id-tagging-schema/pull/1870
[#1885]: https://github.com/openstreetmap/id-tagging-schema/pull/1885
[#1888]: https://github.com/openstreetmap/id-tagging-schema/pull/1888
[#1891]: https://github.com/openstreetmap/id-tagging-schema/pull/1891
[#1892]: https://github.com/openstreetmap/id-tagging-schema/pull/1892
[#1899]: https://github.com/openstreetmap/id-tagging-schema/pull/1899
[#1905]: https://github.com/openstreetmap/id-tagging-schema/pull/1905
[#1906]: https://github.com/openstreetmap/id-tagging-schema/pull/1906
[#1907]: https://github.com/openstreetmap/id-tagging-schema/pull/1907
[#1908]: https://github.com/openstreetmap/id-tagging-schema/pull/1908
[#1909]: https://github.com/openstreetmap/id-tagging-schema/pull/1909
[#1915]: https://github.com/openstreetmap/id-tagging-schema/pull/1915
[#1920]: https://github.com/openstreetmap/id-tagging-schema/pull/1920
[#1938]: https://github.com/openstreetmap/id-tagging-schema/pull/1938
[#1941]: https://github.com/openstreetmap/id-tagging-schema/pull/1941
[#1948]: https://github.com/openstreetmap/id-tagging-schema/pull/1948
[#1949]: https://github.com/openstreetmap/id-tagging-schema/pull/1949
[#1952]: https://github.com/openstreetmap/id-tagging-schema/pull/1952
[#1953]: https://github.com/openstreetmap/id-tagging-schema/pull/1953
[#1955]: https://github.com/openstreetmap/id-tagging-schema/pull/1955
[#1964]: https://github.com/openstreetmap/id-tagging-schema/pull/1964
[#1967]: https://github.com/openstreetmap/id-tagging-schema/pull/1967
[#1969]: https://github.com/openstreetmap/id-tagging-schema/pull/1969
[#1989]: https://github.com/openstreetmap/id-tagging-schema/pull/1989
[#2001]: https://github.com/openstreetmap/id-tagging-schema/pull/2001
[#2008]: https://github.com/openstreetmap/id-tagging-schema/pull/2008
[#2015]: https://github.com/openstreetmap/id-tagging-schema/pull/2015
[#2019]: https://github.com/openstreetmap/id-tagging-schema/pull/2019
[#2020]: https://github.com/openstreetmap/id-tagging-schema/pull/2020
[#2021]: https://github.com/openstreetmap/id-tagging-schema/pull/2021
[#2027]: https://github.com/openstreetmap/id-tagging-schema/pull/2027
[#2029]: https://github.com/openstreetmap/id-tagging-schema/pull/2029
[#2031]: https://github.com/openstreetmap/id-tagging-schema/pull/2031
[#2033]: https://github.com/openstreetmap/id-tagging-schema/pull/2033
[#2034]: https://github.com/openstreetmap/id-tagging-schema/pull/2034
[#2035]: https://github.com/openstreetmap/id-tagging-schema/pull/2035
[#2042]: https://github.com/openstreetmap/id-tagging-schema/pull/2042
[#2043]: https://github.com/openstreetmap/id-tagging-schema/pull/2043
[#2046]: https://github.com/openstreetmap/id-tagging-schema/pull/2046
[@aaei924]: https://github.com/aaei924
[@ak8abhinay]: https://github.com/ak8abhinay
[@ashree2118]: https://github.com/ashree2118
[@bryceco]: https://github.com/bryceco
[@git-tgo]: https://github.com/git-tgo
[@piyushduebycse]: https://github.com/piyushduebycse
[@sbraz]: https://github.com/sbraz
[@simonpoole]: https://github.com/simonpoole


# 6.14.0
##### 2026-Jan-13

#### New Presets

* Add regional preset `community_centre=chitalishte` in Bulgaria ([#1568], thanks [@Dimitar5555])
* Create `railway/signal_box` preset ([#1835], thanks [@k-yle])
* Add preset for `playground=pump` and align wording for `playground=water` ([#1839], thanks [@cuatim])
* Add preset for information=visitor\_centre ([#1484], thanks [@map-per])
* Add Hot Pot restaurant preset ([#1569], thanks [@novolife])
* Create olive\_grove.json preset for landuse ([#1717], thanks [@dp7x])
* [shop/esoteric] create preset for Esoteric Store ([#1505], thanks [@piperswe])

#### New and Changed Fields

* Add Waterway Access Point preset and add fields to Slipway preset ([#1473], thanks [@quincylvania])
* Add field bridge:name=\* and tunnel:name=\* ([#1273], thanks [@SteveLz])
* Add search terms to `shop=esoteric` ([#1830], thanks [@matkoniecz])
* Add search term for "E-Cigarette Shop" ([#1840], thanks [@matkoniecz])
* Add terms for "Toilets" field ([#1853], thanks [@matkoniecz])
* Add `operator` moreField to `amenity=restaurant` ([#1851], thanks [@gy-mate])
* Add `wheelchair=designated` to the wheelchair field ([#1809], thanks [@cuatim])
* Add missing options to `playground` ([#1838], thanks [@cuatim])
* Add more fields to railway presets ([#1728], thanks [@k-yle])
* Add field specification for EVSE identifier ([#1752], thanks [@RoiEXLab])
* Add UPI to payment types ([#1623], thanks [@sanatsathaye])

#### Changed Presets

* Changed landuse=education preset name from Educational Campus to Educational Area ([#1684], thanks [@ilias52730])
* Add support field to router marker preset ([#1665], thanks [@kjonosm])
* Add Waterway Access Point preset and add fields to Slipway preset ([#1473], thanks [@quincylvania])
* Add `opening_hours` field to `public_transport=station` ([#1557], thanks [@novolife])
* Add field `seasonal` to drinking water ([#1867], thanks [@paulklie])
* Add stroller field to cafe, ice cream, and restaurant ([#1837], thanks [@cuatim])
* Move term "water closet" to terms for `amenity=toilets` ([#1854], thanks [@matkoniecz])
* Add terms for "Toilets" field ([#1853], thanks [@matkoniecz])
* Add `operator` moreField to `amenity=restaurant` ([#1851], thanks [@gy-mate])
* Remove \_ from terms, add "diagnostic" for healthcare=laboratory ([#1826], thanks [@matkoniecz])
* Rename 'Motorway Junction / Exit' to 'Motorway Exit' ([#1810], thanks [@matkoniecz])
* Add term "diagnostic" to `healthcare=sample_collection` ([#1827], thanks [@matkoniecz])
* Add `operator` to Cemetery and Graveyard presets ([#1831], thanks [@matkoniecz])
* Better distinguish tourism=office from tourism=visitor\_centre ([#1485], thanks [@map-per])
* Fix preset with no icon (advertising=totem) ([#1729], thanks [@k-yle])
* More specific icon for railway-path crossings ([#1727], thanks [@k-yle])
* Add more fields to railway presets ([#1728], thanks [@k-yle])
* Remove stile tag when retagging barrier=stile ([#1624], thanks [@matkoniecz])
* Add fields to defensive tower ([#1725], thanks [@paulklie])
* Fix typo in 'Roentgenologist' alias ([#1793], thanks [@tjasz])
* Don't include crop=grape in Vineyard preset ([#1777], thanks [@acubens71])
* Add new terms to water works ([#1256], thanks [@matkoniecz])
* Make `building=train_station` searchable ([#1737], thanks [@novolife])

#### Regional Presets and Fields

* Add regional preset `community_centre=chitalishte` in Bulgaria ([#1568], thanks [@Dimitar5555])

#### Bug Fixes

* Revert "Deprecated parking" ([#1849], thanks [@matkoniecz])
* Remove \_ from terms, add "diagnostic" for healthcare=laboratory ([#1826], thanks [@matkoniecz])
* Add wheelchair field to shop=health\_food preset ([#1702], thanks [@srujanaelicherla])
* Allow `tourism=camp_pitch` as vertex ([#1873], thanks [@lint3])

#### Documentation and Other Changes

* Explicitly inherit `fields`/`moreFields` ([#1814], [#1855], thanks [@FloEdelmann], thanks [@matkoniecz])
* Update category label for release-drafter ([#1570], thanks [@tordans])
* Remove dummy presets for secondary uses of the "emergency" tag ([#1680], thanks [@tyrasd])
* Improve definition of template presets be be less confusing ([#1766], thanks [@matkoniecz])

[#1256]: https://github.com/openstreetmap/id-tagging-schema/pull/1256
[#1273]: https://github.com/openstreetmap/id-tagging-schema/pull/1273
[#1473]: https://github.com/openstreetmap/id-tagging-schema/pull/1473
[#1484]: https://github.com/openstreetmap/id-tagging-schema/pull/1484
[#1485]: https://github.com/openstreetmap/id-tagging-schema/pull/1485
[#1505]: https://github.com/openstreetmap/id-tagging-schema/pull/1505
[#1557]: https://github.com/openstreetmap/id-tagging-schema/pull/1557
[#1568]: https://github.com/openstreetmap/id-tagging-schema/pull/1568
[#1569]: https://github.com/openstreetmap/id-tagging-schema/pull/1569
[#1570]: https://github.com/openstreetmap/id-tagging-schema/pull/1570
[#1623]: https://github.com/openstreetmap/id-tagging-schema/pull/1623
[#1624]: https://github.com/openstreetmap/id-tagging-schema/pull/1624
[#1665]: https://github.com/openstreetmap/id-tagging-schema/pull/1665
[#1680]: https://github.com/openstreetmap/id-tagging-schema/pull/1680
[#1684]: https://github.com/openstreetmap/id-tagging-schema/pull/1684
[#1702]: https://github.com/openstreetmap/id-tagging-schema/pull/1702
[#1717]: https://github.com/openstreetmap/id-tagging-schema/pull/1717
[#1725]: https://github.com/openstreetmap/id-tagging-schema/pull/1725
[#1727]: https://github.com/openstreetmap/id-tagging-schema/pull/1727
[#1728]: https://github.com/openstreetmap/id-tagging-schema/pull/1728
[#1729]: https://github.com/openstreetmap/id-tagging-schema/pull/1729
[#1737]: https://github.com/openstreetmap/id-tagging-schema/pull/1737
[#1752]: https://github.com/openstreetmap/id-tagging-schema/pull/1752
[#1766]: https://github.com/openstreetmap/id-tagging-schema/pull/1766
[#1777]: https://github.com/openstreetmap/id-tagging-schema/pull/1777
[#1793]: https://github.com/openstreetmap/id-tagging-schema/pull/1793
[#1809]: https://github.com/openstreetmap/id-tagging-schema/pull/1809
[#1810]: https://github.com/openstreetmap/id-tagging-schema/pull/1810
[#1814]: https://github.com/openstreetmap/id-tagging-schema/pull/1766
[#1826]: https://github.com/openstreetmap/id-tagging-schema/pull/1826
[#1827]: https://github.com/openstreetmap/id-tagging-schema/pull/1827
[#1830]: https://github.com/openstreetmap/id-tagging-schema/pull/1830
[#1831]: https://github.com/openstreetmap/id-tagging-schema/pull/1831
[#1835]: https://github.com/openstreetmap/id-tagging-schema/pull/1835
[#1837]: https://github.com/openstreetmap/id-tagging-schema/pull/1837
[#1838]: https://github.com/openstreetmap/id-tagging-schema/pull/1838
[#1839]: https://github.com/openstreetmap/id-tagging-schema/pull/1839
[#1840]: https://github.com/openstreetmap/id-tagging-schema/pull/1840
[#1849]: https://github.com/openstreetmap/id-tagging-schema/pull/1849
[#1851]: https://github.com/openstreetmap/id-tagging-schema/pull/1851
[#1853]: https://github.com/openstreetmap/id-tagging-schema/pull/1853
[#1854]: https://github.com/openstreetmap/id-tagging-schema/pull/1854
[#1855]: https://github.com/openstreetmap/id-tagging-schema/pull/1766
[#1867]: https://github.com/openstreetmap/id-tagging-schema/pull/1867
[#1873]: https://github.com/openstreetmap/id-tagging-schema/pull/1873
[@acubens71]: https://github.com/acubens71
[@cuatim]: https://github.com/cuatim
[@dp7x]: https://github.com/dp7x
[@ilias52730]: https://github.com/ilias52730
[@lint3]: https://github.com/lint3
[@map-per]: https://github.com/map-per
[@novolife]: https://github.com/novolife
[@piperswe]: https://github.com/piperswe
[@RoiEXLab]: https://github.com/RoiEXLab
[@sanatsathaye]: https://github.com/sanatsathaye
[@tjasz]: https://github.com/tjasz


# 6.13.3
##### 2025-Oct-30

* Introduce placeholder presets for still upstream-referenced presets


# 6.13.1
##### 2025-Oct-23

#### New Presets
* Create unsearchable preset for associatedStreet ([#997], thanks [@serhii-muchychka])
* Preset: shop=mobile\_phone\_accessories ([#1406], thanks [@UKChris-osm])
* Add Fish Farm / Hatchery preset and `aquaculture=*` field ([#1517], thanks [@arch0345])
* Add Ceremonial Gate and related presets ([#1693], thanks [@novolife])
* Add preset for `device_charging_station` ([#1611], thanks [@paulklie])
#### New and Changed Fields
* Add "Cabins" field to Camp Site preset ([#1683], thanks [@kjonosm])
* added wood provided field ([#1738], thanks [@paulklie])
* Update roof shape field to add missing wiki suggestions ([#1654], thanks [@Shrinks99])
* Add option `container` to `building`field ([#1524], thanks [@tordans])
* Add `self_checkout` field to shop=supermarket ([#1649], thanks [@Dimitar5555])
* Add translatable strings to playground field ([#1004], thanks [@kjonosm])
* Support education tag per approved proposal ([#1472], thanks [@quincylvania])
* Add strings for `house=` field and disable Taginfo suggestions ([#1412], thanks [@Dimitar5555])
* Add `groundwater` option to `water_source` field ([#1561], thanks [@chaos-baum])
* Reference payment\_multi to 'payment:\*' for correct wiki link ([#1701], thanks [@srujanaelicherla])
#### Changed Presets
* use temaki-paifang icon for Paifang preset ([#1767], thanks [@novolife])
* add access and fee field to observation tower ([#1726], thanks [@paulklie])
* Restore optional fields of Bakery preset ([#1554], thanks [@novolife])
* Standardize `aerialway` preset terms ([#1753], thanks [@FloEdelmann])
* Add fields to attraction preset ([#1713], thanks [@srujanaelicherla])
* add terms to shop=water ([#1740], thanks [@matkoniecz])
* Add toilets related fields to different presets ([#1533], thanks [@andrewharvey])
* Add term "street fitness" for `leisure=fitness_station` preset ([#1660], thanks [@Dimitar5555])
* add icon for `tower:construction=dish` ([#1716], thanks [@k-yle])
* Add icon for fitness station sign preset ([#1709], thanks [@paulklie])
* Add icon to fitness parallel bars preset ([#1710], thanks [@paulklie])
* Add icon to push up station preset ([#1711], thanks [@paulklie])
* Fix missing tag for `memorial=blue_plaque` preset ([#1689], thanks [@hb0nd])
* Fix icon for Framing Shop preset ([#1707], thanks [@arch0345])
* Make Kebab Fast Food findable by terms "Doner/Döner" ([#1640], thanks [@matkoniecz])
* Do not add implicit `sport=disc_golf` to `leisure=disc_golf_course` features ([#1639], thanks [@Hufkratzer])
* More strictly match historic=building preset ([#1677], thanks [@tyrasd])
* Remove redundant `internet_access` from preset `aerodrome` ([#1676], thanks [@tordans])
* Add `inscription` field to `tourism=artwork` ([#1664], thanks [@kjonosm])
* Add river preset to water category ([#1567], thanks [@novolife])
* Improve reference for Amphitheater preset ([#1647], thanks [@arch0345])
#### Regional Presets and Fields
* Restrict Sand Bath field to Japan ([#1754], thanks [@novolife])
* added wood provided field ([#1738], thanks [@paulklie])
* Change the default placeholder for `phone` numbers to a country code that no other country uses. ([#1491], thanks [@youssefelzedy])
* Add charging point terms to charging station ([#1698], thanks [@FloEdelmann])
#### Bug Fixes
* Fix missing tag for `memorial=blue_plaque` preset ([#1689], thanks [@hb0nd])
* Do not add implicit `sport=disc_golf` to `leisure=disc_golf_course` features ([#1639], thanks [@Hufkratzer])
#### Documentation and Other Changes
* CI: Configure dependabot to update package.json ([#1255], thanks [@tordans])
* Docs: Update wording "Data item", "OSM Wiki data item" ([#1506], thanks [@tordans])
* Standardize field terms ([#1760], thanks [@FloEdelmann])
* Cleanup presets and fields to adhere to stricter schema ([#1759], thanks [@FloEdelmann])
* Standardize preset terms ([#1758], thanks [@FloEdelmann])

[#997]: https://github.com/openstreetmap/id-tagging-schema/pull/997
[#1004]: https://github.com/openstreetmap/id-tagging-schema/pull/1004
[#1255]: https://github.com/openstreetmap/id-tagging-schema/pull/1255
[#1406]: https://github.com/openstreetmap/id-tagging-schema/pull/1406
[#1412]: https://github.com/openstreetmap/id-tagging-schema/pull/1412
[#1472]: https://github.com/openstreetmap/id-tagging-schema/pull/1472
[#1491]: https://github.com/openstreetmap/id-tagging-schema/pull/1491
[#1506]: https://github.com/openstreetmap/id-tagging-schema/pull/1506
[#1517]: https://github.com/openstreetmap/id-tagging-schema/pull/1517
[#1524]: https://github.com/openstreetmap/id-tagging-schema/pull/1524
[#1533]: https://github.com/openstreetmap/id-tagging-schema/pull/1533
[#1554]: https://github.com/openstreetmap/id-tagging-schema/pull/1554
[#1561]: https://github.com/openstreetmap/id-tagging-schema/pull/1561
[#1567]: https://github.com/openstreetmap/id-tagging-schema/pull/1567
[#1611]: https://github.com/openstreetmap/id-tagging-schema/pull/1611
[#1639]: https://github.com/openstreetmap/id-tagging-schema/pull/1639
[#1640]: https://github.com/openstreetmap/id-tagging-schema/pull/1640
[#1647]: https://github.com/openstreetmap/id-tagging-schema/pull/1647
[#1649]: https://github.com/openstreetmap/id-tagging-schema/pull/1649
[#1654]: https://github.com/openstreetmap/id-tagging-schema/pull/1654
[#1660]: https://github.com/openstreetmap/id-tagging-schema/pull/1660
[#1664]: https://github.com/openstreetmap/id-tagging-schema/pull/1664
[#1676]: https://github.com/openstreetmap/id-tagging-schema/pull/1676
[#1677]: https://github.com/openstreetmap/id-tagging-schema/pull/1677
[#1683]: https://github.com/openstreetmap/id-tagging-schema/pull/1683
[#1689]: https://github.com/openstreetmap/id-tagging-schema/pull/1689
[#1693]: https://github.com/openstreetmap/id-tagging-schema/pull/1693
[#1698]: https://github.com/openstreetmap/id-tagging-schema/pull/1698
[#1701]: https://github.com/openstreetmap/id-tagging-schema/pull/1701
[#1707]: https://github.com/openstreetmap/id-tagging-schema/pull/1707
[#1709]: https://github.com/openstreetmap/id-tagging-schema/pull/1709
[#1710]: https://github.com/openstreetmap/id-tagging-schema/pull/1710
[#1711]: https://github.com/openstreetmap/id-tagging-schema/pull/1711
[#1713]: https://github.com/openstreetmap/id-tagging-schema/pull/1713
[#1716]: https://github.com/openstreetmap/id-tagging-schema/pull/1716
[#1726]: https://github.com/openstreetmap/id-tagging-schema/pull/1726
[#1738]: https://github.com/openstreetmap/id-tagging-schema/pull/1738
[#1740]: https://github.com/openstreetmap/id-tagging-schema/pull/1740
[#1753]: https://github.com/openstreetmap/id-tagging-schema/pull/1753
[#1754]: https://github.com/openstreetmap/id-tagging-schema/pull/1754
[#1758]: https://github.com/openstreetmap/id-tagging-schema/pull/1758
[#1759]: https://github.com/openstreetmap/id-tagging-schema/pull/1759
[#1760]: https://github.com/openstreetmap/id-tagging-schema/pull/1760
[#1767]: https://github.com/openstreetmap/id-tagging-schema/pull/1767
[@andrewharvey]: https://github.com/andrewharvey
[@chaos-baum]: https://github.com/chaos-baum
[@paulklie]: https://github.com/paulklie
[@Shrinks99]: https://github.com/Shrinks99
[@srujanaelicherla]: https://github.com/srujanaelicherla
[@tyrasd]: https://github.com/tyrasd
[@UKChris-osm]: https://github.com/UKChris-osm


# 6.12.0
##### 2025-Jul-23

#### New Presets
* Add preset for `climbing=route` point, way and relation ([#1598], thanks [@harahu])
* Add preset for `climbing=crag` point and relation ([#1597], thanks [@harahu])
* Add preset for `memorial=blue_plaque` ([#1601], thanks [@hb0nd])
* Add preset for `climbing=route_bottom` ([#1590], thanks [@zbycz])
* Add historic=aircraft Preset ([#1556], thanks [@novolife])
* Create teahouse preset ([#1555], thanks [@novolife])
#### New and Changed Fields
* Add bridge to the structure field of canal ([#1587], thanks [@novolife])
* Add preset for `climbing=area` ([#1596], thanks [@harahu])
* Add "Suitable For Dogs" field to `amenity=drinking_water` preset ([#1584], thanks [@codeinabox])
* Add roof shape and roof height fields to building presets ([#1552], thanks [@trs998])
* Fix fields of `historic=aircraft` ([#1566], thanks [@novolife])
#### Changed Presets
* Add terms to `shop=fabric` ([#1619], thanks [@matkoniecz])
* Add term "solicitor" to  lawyer preset ([#1604], thanks [@hb0nd])
* Add terms to `amenity=toilets` preset ([#1583], thanks [@matkoniecz])
* Add `direction` field to Observation Tower preset ([#1575], thanks [@zbycz])
* Add terms to `amenity=telephone` ([#1574], thanks [@matkoniecz])
* Make `social_facility` more findable ([#1576], thanks [@matkoniecz])
* Add term "apparel" to `shop=clothes` preset ([#1382], thanks [@matkoniecz])
* Add term to `shop=stationery` to prevent misspelling ([#1514], thanks [@matkoniecz])
* Add `ref` key to `natural=tree` `moreFields` ([#1398], thanks [@gy-mate])
#### Regional Presets and Fields
* Add preset for `memorial=blue_plaque` ([#1601], thanks [@hb0nd])
#### Documentation and Other Changes
* Docs: Update broken transifex links ([#1630], thanks [@homersimpsons])
* Docs/Governance: Add closing of abandoned PRs to responsibilities of the the triage role ([#1603], thanks [@matkoniecz])
* Docs: Add detailed information on integration testing ([#1593], thanks [@harahu])
* Docs: Streamline wording of PR preview ([#1606], thanks [@tordans])

[#1382]: https://github.com/openstreetmap/id-tagging-schema/pull/1382
[#1398]: https://github.com/openstreetmap/id-tagging-schema/pull/1398
[#1514]: https://github.com/openstreetmap/id-tagging-schema/pull/1514
[#1552]: https://github.com/openstreetmap/id-tagging-schema/pull/1552
[#1555]: https://github.com/openstreetmap/id-tagging-schema/pull/1555
[#1556]: https://github.com/openstreetmap/id-tagging-schema/pull/1556
[#1566]: https://github.com/openstreetmap/id-tagging-schema/pull/1566
[#1574]: https://github.com/openstreetmap/id-tagging-schema/pull/1574
[#1575]: https://github.com/openstreetmap/id-tagging-schema/pull/1575
[#1576]: https://github.com/openstreetmap/id-tagging-schema/pull/1576
[#1583]: https://github.com/openstreetmap/id-tagging-schema/pull/1583
[#1584]: https://github.com/openstreetmap/id-tagging-schema/pull/1584
[#1587]: https://github.com/openstreetmap/id-tagging-schema/pull/1587
[#1590]: https://github.com/openstreetmap/id-tagging-schema/pull/1590
[#1593]: https://github.com/openstreetmap/id-tagging-schema/pull/1593
[#1596]: https://github.com/openstreetmap/id-tagging-schema/pull/1596
[#1597]: https://github.com/openstreetmap/id-tagging-schema/pull/1597
[#1598]: https://github.com/openstreetmap/id-tagging-schema/pull/1598
[#1601]: https://github.com/openstreetmap/id-tagging-schema/pull/1601
[#1603]: https://github.com/openstreetmap/id-tagging-schema/pull/1603
[#1604]: https://github.com/openstreetmap/id-tagging-schema/pull/1604
[#1606]: https://github.com/openstreetmap/id-tagging-schema/pull/1606
[#1619]: https://github.com/openstreetmap/id-tagging-schema/pull/1619
[#1630]: https://github.com/openstreetmap/id-tagging-schema/pull/1630
[@homersimpsons]: https://github.com/homersimpsons
[@hb0nd]: https://github.com/hb0nd
[@novolife]: https://github.com/novolife
[@codeinabox]: https://github.com/codeinabox
[@trs998]: https://github.com/trs998
[@zbycz]: https://github.com/zbycz


# 6.11.0
##### 2025-May-12

#### New Presets
* Add `crossing=informal` as unsearchable preset for point and line geometries ([#1140], thanks [@mikaeldui])
#### New and Changed Fields
* Remove `source` field by marking it as a field to be used on changesets (only) ([#1508], thanks [@tordans])
#### Changed Presets
* Add `ref` field to `amenity=bicycle_rental` ([#1519], thanks [@kjonosm])
* Update reference tags for recycling containers and centres ([#1497], thanks [@Dimitar5555])
* Add search term "empty" to Vacant Shop preset ([#1499], thanks [@matkoniecz])
#### Deprecated Tags
* Remove `highway=ford` deprecation ([#1492], thanks [@quincylvania])
#### Bug Fixes
* Fix broken "Address" documentation link ([#1489], thanks [@Vectorial1024])
#### Documentation and Other Changes
* Consistently use term "Wikibase" for data items also in contribution guidelines ([#1504], thanks [@matkoniecz])
* Clarify term "Wikibase" for data items in the OSM wiki ([#1502], thanks [@matkoniecz])
* Set up `release-drafter` ([#1503])

[#1140]: https://github.com/openstreetmap/id-tagging-schema/pull/1140
[#1508]: https://github.com/openstreetmap/id-tagging-schema/pull/1508
[#1519]: https://github.com/openstreetmap/id-tagging-schema/pull/1519
[#1497]: https://github.com/openstreetmap/id-tagging-schema/pull/1497
[#1499]: https://github.com/openstreetmap/id-tagging-schema/pull/1499
[#1492]: https://github.com/openstreetmap/id-tagging-schema/pull/1492
[#1489]: https://github.com/openstreetmap/id-tagging-schema/pull/1489
[#1504]: https://github.com/openstreetmap/id-tagging-schema/pull/1504
[#1502]: https://github.com/openstreetmap/id-tagging-schema/pull/1502
[#1503]: https://github.com/openstreetmap/id-tagging-schema/pull/1503
[@Vectorial1024]: https://github.com/Vectorial1024


# 6.10.0
##### 2025-Mar-20

#### New Presets
* Add preset for `amenity=veterinary_pharmacy` ([#1451], thanks [@Avan2021])
* Add preset for `shop=groundskeeping` ([#1448], thanks [@Avan2021])
* Add preset for `shop=bbq` ([#1430], thanks [@andrewharvey])
#### Changed Presets
* Show `fire_hydrant/position` field by default for all Hydrants ([#1441], thanks [@sun-geo])
* Add `wheelchair` field to Cycle Barrier preset ([#1232], thanks [@k-yle])
* Add `operator` field to `highway=street_lamp` ([#1327], thanks [@CorruptComputer])
* Use couch icon for `craft=upholsterer` ([#1462], thanks [@westnordost])
* Update icons for some shop presets: (`vacant` [#1457], `art` [#1458], `craft` [#1459], `e-cigarette` [#1460], `amenity=marketplace` [#1461], thanks [@westnordost])
#### New and Changed Fields
* Add fields for Cycle Barrier properties: `cycle_barrier` type, `cycle_barrier:installation`, `deflection` angle, `maxwidth:physical`, `opening` width, `overlap` width and `spacing` distance ([#1232], thanks [@k-yle])
* Add field for Center-Pivot Irrigation `irrigation=pivot` ([#1320], thanks [@arch0345])
* Add `entrance=shop` value also to Entrance Type field ([#1446])
* Add field toilets to `amenity=fast_food` as `moreFileds` ([#1454], thanks [@Avan2021])
* Use translated strings for `bridge`  and `tunnel` values also in `structure` fields
* Add values `stone` and `tilework` to Artwork Type field ([#1443], thanks [@okainov])
#### Bugfixes
* Remove tag deprecation rule for `shop=photo_studio` ([#1407])
#### Documentation and Other Changes
* Remove `interim` directory in main branch (it's now available in a dedicated branch called `interim`) ([#1307])

[#1232]: https://github.com/openstreetmap/id-tagging-schema/pull/1232
[#1320]: https://github.com/openstreetmap/id-tagging-schema/pull/1320
[#1327]: https://github.com/openstreetmap/id-tagging-schema/pull/1327
[#1307]: https://github.com/openstreetmap/id-tagging-schema/pull/1307
[#1407]: https://github.com/openstreetmap/id-tagging-schema/issues/1407
[#1430]: https://github.com/openstreetmap/id-tagging-schema/pull/1430
[#1441]: https://github.com/openstreetmap/id-tagging-schema/pull/1441
[#1443]: https://github.com/openstreetmap/id-tagging-schema/pull/1443
[#1446]: https://github.com/openstreetmap/id-tagging-schema/pull/1446
[#1448]: https://github.com/openstreetmap/id-tagging-schema/pull/1448
[#1451]: https://github.com/openstreetmap/id-tagging-schema/pull/1451
[#1454]: https://github.com/openstreetmap/id-tagging-schema/pull/1454
[#1457]: https://github.com/openstreetmap/id-tagging-schema/pull/1457
[#1458]: https://github.com/openstreetmap/id-tagging-schema/pull/1458
[#1459]: https://github.com/openstreetmap/id-tagging-schema/pull/1459
[#1460]: https://github.com/openstreetmap/id-tagging-schema/pull/1460
[#1461]: https://github.com/openstreetmap/id-tagging-schema/pull/1461
[#1462]: https://github.com/openstreetmap/id-tagging-schema/pull/1462
[@Avan2021]: https://github.com/Avan2021
[@sun-geo]: https://github.com/sun-geo
[@CorruptComputer]: https://github.com/CorruptComputer


# 6.9.1
##### 2025-Feb-18

* fix "Detached House" translation in en-GB ([#1438])

[#1438]: https://github.com/openstreetmap/id-tagging-schema/issues/1438


# 6.9.0
##### 2025-Feb-06

#### New Presets
* Add preset for `office=translator` ([#1298], thanks [@deevroman])
* Add hidden presets for `highway=path + path=crossing` ([#1201], thanks [@tordans])
* Add preset for `shop=gold_buyer` ([#1374], thanks [@matkoniecz])
* Add preset for `natural=arch` ([#1352], thanks [@jake-low])
* Add preset for `entrance=shop` ([#1299], thanks [@deevroman])
* Add presets for `cycleway=traffic_island` ([#1068], thanks [@k-yle])
* Rework crossing presets to be better structured and easier to work with ([#1201], thanks [@tordans])
#### Changed Presets
* Add `building` (with default value `yes`) field to Funeral Service Hall preset ([#1324], thanks [@arch0345])
* Add additional search terms to Monitoring Station preset ([#1347], thanks [@mnalis])
* Add additional search terms to Public Bookcase Station preset ([#1333], [#1354], thanks [@Coehill] and [@danieldegroot2])
* Change icon of Ticket Validator preset ([#1388], thanks [@matkoniecz])
* Rename `shop=yes` to reuse the name "Shop (Unspecified type)" ([#1415], thanks [@Dimitar5555])
* Only apply `layer=1` on newly created `building=roof` objects ([#1342]) and tweak fields of roof preset
#### New and Changed Fields
* Add `camp_site` (type) field to Campground preset ([#1286], thanks [@osmuser63783])
* Improve label of `internet_access` field ([#1346], thanks [@mnalis])
* Add value `e-cigarettes` to `vending` field of Vending Machine preset ([#1371], thanks [@tiuck])
* Add translatable strings for values of the `map_type` tag ([#1373], thanks [@tiuck])
* Add value `sac_scale=strolling` to Hiking Path Difficulty field ([#1383], thanks [@felagund])
* Add descriptions to options for `parking` field ([#1402], thanks [@Nekzuris])
* Add universal field for `panoramax` photo ids ([#1344], thanks [@mnalis])
* Include `addr:town` in list of tags of the Address field ([#1433])
#### Regional Presets and Fields
* Add presets for `meadow=meadow_orchard`, `orchard=meadow_orchard` ([#1218], thanks [@tordans])
* Add presets for `highway=path-`based bicycle-foot path tagging in some European countries ([#1384], thanks [@olafkryus])
#### Deprecated Tags
* Replace ~~`information=map + map_type=tactile_map`~~ with information=tactile_map ([#1373], thanks [@tiuck])
* Replace ~~`information=map + map_type=tactile_model`~~ with information=tactile_model ([#1373], thanks [@tiuck])
* Replace ~~`parking:lane:*=*`~~ with `parking:*` tags ([#1390], thanks [@tiptoptom])
* Replace ~~`cycleway*=opposite`~~ with `oneway:bicycle=no` ([#1295], thanks [@tordans])
#### Bugfixes
* Fix spelling of Amphitheater preset to American English ([#1366], thanks [@1ec5])
#### Documentation and Other Changes
* Improve documentation about how ℹ️ icon works in iD ([#1257], thanks [@tordans])
* Clarify guidelines about deprecation rules ([#1309], thanks [@tordans])
* Add question about potential preset icon to github issue template ([#1377], thanks [@tordans])
* Synchronize list of discardable tags with JOSM ([#1423])

[#1201]: https://github.com/openstreetmap/id-tagging-schema/pull/1201
[#1218]: https://github.com/openstreetmap/id-tagging-schema/pull/1218
[#1257]: https://github.com/openstreetmap/id-tagging-schema/pull/1257
[#1286]: https://github.com/openstreetmap/id-tagging-schema/pull/1286
[#1295]: https://github.com/openstreetmap/id-tagging-schema/pull/1295
[#1309]: https://github.com/openstreetmap/id-tagging-schema/pull/1309
[#1324]: https://github.com/openstreetmap/id-tagging-schema/pull/1324
[#1333]: https://github.com/openstreetmap/id-tagging-schema/pull/1333
[#1342]: https://github.com/openstreetmap/id-tagging-schema/issues/1342
[#1344]: https://github.com/openstreetmap/id-tagging-schema/pull/1344
[#1346]: https://github.com/openstreetmap/id-tagging-schema/pull/1346
[#1347]: https://github.com/openstreetmap/id-tagging-schema/pull/1347
[#1354]: https://github.com/openstreetmap/id-tagging-schema/pull/1354
[#1366]: https://github.com/openstreetmap/id-tagging-schema/pull/1366
[#1371]: https://github.com/openstreetmap/id-tagging-schema/pull/1371
[#1373]: https://github.com/openstreetmap/id-tagging-schema/pull/1373
[#1377]: https://github.com/openstreetmap/id-tagging-schema/pull/1377
[#1383]: https://github.com/openstreetmap/id-tagging-schema/pull/1383
[#1384]: https://github.com/openstreetmap/id-tagging-schema/pull/1384
[#1388]: https://github.com/openstreetmap/id-tagging-schema/pull/1388
[#1390]: https://github.com/openstreetmap/id-tagging-schema/pull/1390
[#1402]: https://github.com/openstreetmap/id-tagging-schema/pull/1402
[#1415]: https://github.com/openstreetmap/id-tagging-schema/pull/1415
[#1423]: https://github.com/openstreetmap/id-tagging-schema/issues/1423
[#1433]: https://github.com/openstreetmap/id-tagging-schema/pull/1433
[@deevroman]: https://github.com/deevroman
[@jake-low]: https://github.com/jake-low
[@Coehill]: https://github.com/Coehill
[@tiuck]: https://github.com/tiuck
[@felagund]: https://github.com/felagund


# 6.8.1
##### 2024-Aug-19

* Update translations from Transifex


# 6.8.0
##### 2024-Aug-19

#### New Presets
* Add preset for `man_made=flare` ([#1237])
* Add presets for Ski Jump features ([#1176], thanks [@olafkryus])
* Add preset for `leisure=bathing_place` ([#1274], thanks [@osmuser63783])
* Add preset for `hairdresser=barber` ([#1165], thanks [@kjonosm])
* Add preset for `man_made=footwear_decontamination` ([#1235])
* Add preset for Go Kart Facility ([#1281], thanks [@arch0345])
* Add preset for Chinese Fast Food ([#1280], thanks [@arch0345])
* Add preset for `amenity=swingerclub` ([#1187], thanks [@Asteliks])
* Add presets for dedicated types of Community Centers ([#1200], thanks [@tiptoptom])
#### Changed Presets
* Add `activity` field to Trail Marker preset ([#1197], thanks [@danieldegroot2])
* Add `maxweight` field to Helipad preset ([#1234])
* Add `organic` field to the following presets: Cafe, Fast Food, Ice Cream Shop, Restaurant ([#1247], thanks [@ToastHawaii])
* Allow presets to be mapped as vertices: Ticket Validator, Fuel Pump, Mineshaft, Marker, Sinkhole, Public Transport Stations, Welcome Sign ([#1233])
* Add `maxheight` field to Parking Garage Entrance/Exit preset ([#232], thanks [@cicku])
#### New and Changed Fields
* Add `armrest` field for Bench preset ([#1227], thanks [@bompstable])
* Add additional translatable values to the `surface` field: `clay`, `concrete:lanes`, `concrete:plates`, `grass_paver`, `pebblestone`, `tartan` ([#1198], thanks [@michalgwo])
* Add common name tags as universal fields: `alt_name`, `loc_name`, `nat_name`, `official_name`, `reg_name`, `short_name` ([#215], thanks [@1ec5])
* Add value `ghost_bike` to the memorial type field ([#1302], thanks [@mnalis])
#### Deprecated Tags
* Add tag upgrade rule for `sidewalk=none` to `sidewalk=no`
#### Bugfixes
* Fix typo for tag value `material=reinforced_concrete` ([#1245], thanks [@Dimitar5555])
* Remove unnecessary `matchScore` property from Kitchen Garden preset ([#1253])
* Fix tag for roller coaster track type field ([#1293], thanks [@arch0345])
#### Documentation and Other Changes
* Skip `dist` directory for searching in VS Code ([#1219])
* Change _deploy_ workflow to write `interim` data to a dedicated branch, instead of the `main` development branch ([#1307])
* Add repo governance documentation, including roles (co-maintainers, issue triage helpers, contributors) ([#1230])
* Document guidelines for presets, fields and tag deprecations ([#1229])
* Add pull request template ([#1239])

[#215]: https://github.com/openstreetmap/id-tagging-schema/pull/215
[#222]: https://github.com/openstreetmap/id-tagging-schema/pull/222
[#232]: https://github.com/openstreetmap/id-tagging-schema/pull/232
[#1165]: https://github.com/openstreetmap/id-tagging-schema/pull/1165
[#1167]: https://github.com/openstreetmap/id-tagging-schema/pull/1167
[#1187]: https://github.com/openstreetmap/id-tagging-schema/pull/1187
[#1197]: https://github.com/openstreetmap/id-tagging-schema/pull/1197
[#1198]: https://github.com/openstreetmap/id-tagging-schema/pull/1198
[#1200]: https://github.com/openstreetmap/id-tagging-schema/pull/1200
[#1219]: https://github.com/openstreetmap/id-tagging-schema/pull/1219
[#1227]: https://github.com/openstreetmap/id-tagging-schema/pull/1227
[#1229]: https://github.com/openstreetmap/id-tagging-schema/pull/1229
[#1230]: https://github.com/openstreetmap/id-tagging-schema/pull/1230
[#1233]: https://github.com/openstreetmap/id-tagging-schema/pull/1233
[#1234]: https://github.com/openstreetmap/id-tagging-schema/pull/1234
[#1235]: https://github.com/openstreetmap/id-tagging-schema/pull/1235
[#1237]: https://github.com/openstreetmap/id-tagging-schema/pull/1237
[#1176]: https://github.com/openstreetmap/id-tagging-schema/pull/1176
[#1239]: https://github.com/openstreetmap/id-tagging-schema/pull/1239
[#1245]: https://github.com/openstreetmap/id-tagging-schema/pull/1245
[#1247]: https://github.com/openstreetmap/id-tagging-schema/pull/1247
[#1253]: https://github.com/openstreetmap/id-tagging-schema/pull/1253
[#1274]: https://github.com/openstreetmap/id-tagging-schema/pull/1274
[#1280]: https://github.com/openstreetmap/id-tagging-schema/pull/1280
[#1281]: https://github.com/openstreetmap/id-tagging-schema/pull/1281
[#1293]: https://github.com/openstreetmap/id-tagging-schema/pull/1293
[#1302]: https://github.com/openstreetmap/id-tagging-schema/pull/1302
[#1307]: https://github.com/openstreetmap/id-tagging-schema/pull/1307
[@bompstable]: https://github.com/bompstable
[@michalgwo]: https://github.com/michalgwo
[@ToastHawaii]: https://github.com/ToastHawaii
[@olafkryus]: https://github.com/olafkryus
[@osmuser63783]: https://github.com/osmuser63783
[@Asteliks]: https://github.com/Asteliks
[@cicku]: https://github.com/cicku


# 6.7.3
##### 2024-Apr-5

* Fix error in tag upgrade rule: `traffic_calming=island + area=yes` was falsely upgraded to `area:highway=traffic_calming` instead of `…=traffic_island` ([#1180])

[#1180]: https://github.com/openstreetmap/id-tagging-schema/issues/1180


# 6.7.2
##### 2024-Mar-15

* Upgrade objects tagged with `traffic_calming=island + area=yes` to `area:highway=traffic_island` ([#1162])

[#1162]: https://github.com/openstreetmap/id-tagging-schema/issues/1162


# 6.7.1
##### 2024-Mar-14

* Fix URLs to icons from the maki icon set in the taginfo-project output ([schema-builder#119])

[schema-builder#119]: https://github.com/ideditor/schema-builder/pull/119


# schema-builder 6.5.1
##### 2024-Mar-14

* Also include category icons in `/interim/icons.json`


# schema-builder 6.5.0
##### 2024-Mar-14

* Fix links to icons from the maki icon set ([#119], thanks [@Cj-Malone])
* Write a list of used icons to the `/interim` directory, so they can be more timely pre-fetched/included by consumer applications like iD

[#119]: https://github.com/ideditor/schema-builder/pull/119


# 6.7.0
##### 2024-Mar-14

#### New Presets
* Add preset for `man_made=clarifier` ([#1091], thanks [@arch0345])
* Add preset `amenity=dog_toilet` ([#1095], thanks [@cnotin])
* Add preset for Book Return Drop Boxes (`amenity=library_dropoff`) ([#1037], thanks [@arch0345])
* Add preset for Hot Tub (`leisure=hot_tub`) ([#1008], thanks [@arch0345])
* Add preset for `emergency=disaster_response` ([#1108], thanks [@andrewharvey])
* Add preset for `amenity=luggage_locker` ([#1121], thanks [@kjonosm])
* Add preset for Kitchen Garden (`leisure=garden` + `garden:type=kitchen`) ([#1135], thanks [@imagoiq])
* Add preset for `historic=cannon` ([#1134], thanks [@qugebert])
* Add preset for `amenity=bicycle_wash` ([#1032], thanks [@mcliquid])
#### Changed Presets
* Add `ref` field to `railway=switch` preset ([#1083], thanks [@gy-mate])
* Improve icon for Thai Restaurant preset ([#1090], thanks [@louwers])
* Move `bottle` field to optional fields in the Drinking Water preset ([#1101])
* Add access field to Parking Space preset ([#1123], thanks [@watmildon])
* Include Informal Path preset in Paths category ([#1131], thanks [@k-yle])
* Add Structure field to Steps preset to mark them as a bridge for example ([#1128], thanks [@k-yle])
* Add road-related fields to Busway preset ([#1127], thanks [@k-yle])
* Add `via` field to Ferry Route preset ([#1127], thanks [@k-yle])
* Add `changing_table` as optional field to several POI presets ([#1139], thanks [@mangerlahn])
* Add more search terms to Transit Ticket Vending Machine preset ([#1142], thanks [@matkoniecz])
* Add more search terms to Public Bookcase preset ([#1150], thanks [@matkoniecz])
* Add `oneway` as optional field to Crossing ways, Footways, Paths, Steps and Track Roads ([#1143], thanks [@tordans])
* Make all Tree-type presets searchable ([#1156])
#### New and Changed Fields
* Add new `ref` (Line Number) and `railway:track_ref` (Track Number) fields to the `railway=rail` preset ([#1083], thanks [@gy-mate])
* Add new `railway:switch` (Switch Type) field to `railway=switch` preset ([#1084], thanks [@gy-mate])
* Add field for `summit:cross` tag on `natural=peak` objects ([#1088], thanks [@qugebert])
* Add `unleashed` as an option for the `dog` field
* Add translatable options for swimming pool Type field ([#1008], thanks [@arch0345])
* Add option `millstone` to the field for the `historic` tag ([#1067])
* Add field for menstrual products (`toilets:menstrual_products`) on Toilets and POIs with the `toilet` field ([#1116], thanks [@moan0s])
* Add field to specify the Type of Lifeguard locations
* Show translated options in `sport_pub` field and add value for `sport=darts` to it as well as the generic `sport` field
* Add translatable options and descriptions to `kerb` field ([#1029], thanks [@kjonosm])
* Include icons with the options of the `kerb` field
* Don't repeat kerb Type field in the type-specific Kerb presets
* Add field for `fortification_type` tag for features mapped as `archaeological_site=fortification` ([#1129], thanks [@k-yle])
* Add translatable options to `bridge` field for `man_made=bridge` features ([#1002], thanks [@kjonosm])
* Clarify that `left`/`right` are meant to be mapped relative to the driving direction for `highway=cyclist_waiting_aid` features ([iD#10128])
#### Regional Presets and Fields
#### Deprecated Tags
* Mark `emergency=lifeguard_tower/lifeguard_base/lifeguard_platform` and `emergency=water_rescue_station` as deprecated in favor of `emergency=lifeguard + lifeguard=*`/`emergency=water_rescue` ([#1098], thanks [@westnordost])
* Mark `tourism=resort` as deprecated in favor of `leisure=resort` ([#1103], thanks [@westnordost])
* Mark `tourism=picnic_table` as deprecated in favor of `leisure=picnic_table` ([#1104], thanks [@westnordost])
* Mark `industrial=brickworks` as deprecated in favor of `industrial=brickyard` ([#1105], thanks [@qugebert])
* Mark `amenity=ses_station` as deprecated in favor of `emergency=disaster_response` ([#1109], thanks [@qugebert])
* Mark `leisure=maze` as deprecated in favor of `attraction=maze` ([#1102], thanks [@westnordost])
* Mark `amenity=lockers` as deprecated in favor of `amenity=locker` ([#1124], thanks [@kjonosm])
#### Bugfixes
* Allow Bike Parking features to be mapped as a line ([#1114])
* Fix wrong description and add missing value for `lpg`/`lng` values of the Fuel field ([#1130], thanks [@k-yle])
* Don't automatically add `building=yes` on `man_made=works` objects ([#1132])
* Disallow area geometry type on `traffic_calming=island` preset ([#1076])
* Allow `historic=ruins` to be mapped as lines ([#1149])

[#1067]: https://github.com/openstreetmap/id-tagging-schema/issues/1067
[#1101]: https://github.com/openstreetmap/id-tagging-schema/issues/1101
[#1114]: https://github.com/openstreetmap/id-tagging-schema/issues/1114
[#1132]: https://github.com/openstreetmap/id-tagging-schema/issues/1132
[#1149]: https://github.com/openstreetmap/id-tagging-schema/issues/1149
[#1156]: https://github.com/openstreetmap/id-tagging-schema/issues/1156
[#1002]: https://github.com/openstreetmap/id-tagging-schema/pull/1002
[#1008]: https://github.com/openstreetmap/id-tagging-schema/pull/1008
[#1029]: https://github.com/openstreetmap/id-tagging-schema/pull/1029
[#1032]: https://github.com/openstreetmap/id-tagging-schema/pull/1032
[#1037]: https://github.com/openstreetmap/id-tagging-schema/pull/1037
[#1076]: https://github.com/openstreetmap/id-tagging-schema/pull/1076
[#1083]: https://github.com/openstreetmap/id-tagging-schema/pull/1083
[#1084]: https://github.com/openstreetmap/id-tagging-schema/pull/1084
[#1088]: https://github.com/openstreetmap/id-tagging-schema/pull/1088
[#1090]: https://github.com/openstreetmap/id-tagging-schema/pull/1090
[#1091]: https://github.com/openstreetmap/id-tagging-schema/pull/1091
[#1095]: https://github.com/openstreetmap/id-tagging-schema/pull/1095
[#1098]: https://github.com/openstreetmap/id-tagging-schema/pull/1098
[#1102]: https://github.com/openstreetmap/id-tagging-schema/pull/1102
[#1103]: https://github.com/openstreetmap/id-tagging-schema/pull/1103
[#1104]: https://github.com/openstreetmap/id-tagging-schema/pull/1104
[#1105]: https://github.com/openstreetmap/id-tagging-schema/pull/1105
[#1106]: https://github.com/openstreetmap/id-tagging-schema/pull/1106
[#1108]: https://github.com/openstreetmap/id-tagging-schema/pull/1108
[#1109]: https://github.com/openstreetmap/id-tagging-schema/pull/1109
[#1116]: https://github.com/openstreetmap/id-tagging-schema/pull/1116
[#1121]: https://github.com/openstreetmap/id-tagging-schema/pull/1121
[#1123]: https://github.com/openstreetmap/id-tagging-schema/pull/1123
[#1124]: https://github.com/openstreetmap/id-tagging-schema/pull/1124
[#1126]: https://github.com/openstreetmap/id-tagging-schema/pull/1126
[#1127]: https://github.com/openstreetmap/id-tagging-schema/pull/1127
[#1128]: https://github.com/openstreetmap/id-tagging-schema/pull/1128
[#1129]: https://github.com/openstreetmap/id-tagging-schema/pull/1129
[#1130]: https://github.com/openstreetmap/id-tagging-schema/pull/1130
[#1131]: https://github.com/openstreetmap/id-tagging-schema/pull/1131
[#1134]: https://github.com/openstreetmap/id-tagging-schema/pull/1134
[#1135]: https://github.com/openstreetmap/id-tagging-schema/pull/1135
[#1136]: https://github.com/openstreetmap/id-tagging-schema/pull/1136
[#1139]: https://github.com/openstreetmap/id-tagging-schema/pull/1139
[#1142]: https://github.com/openstreetmap/id-tagging-schema/pull/1142
[#1143]: https://github.com/openstreetmap/id-tagging-schema/pull/1143
[#1150]: https://github.com/openstreetmap/id-tagging-schema/pull/1150
[iD#10128]: https://github.com/openstreetmap/iD/issues/10128
[@gy-mate]: https://github.com/gy-mate
[@qugebert]: https://github.com/qugebert
[@louwers]: https://github.com/louwers
[@moan0s]: https://github.com/moan0s
[@imagoiq]: https://github.com/imagoiq
[@mangerlahn]: https://github.com/mangerlahn
[@cnotin]: https://github.com/cnotin


# 6.6.0
##### 2024-Jan-24

#### New Presets
* Add preset for `man_made=insect_hotel` ([#1020], thanks [@tordans])
* Add preset for `highway=cyclist_waiting_aid` ([#1069], thanks [@k-yle])
* Add presets for tracks, stations and supports of roller coasters ([#985], thanks [@arch0345])
* Add new preset for Fuel Pumps and adjust current preset for Fuel Vending Machines ([#988], thanks [@Dimitar5555])
* Add a preset for Snack Vending Machines (`vending=food` + `food=snacks`) ([#1038], thanks [@arch0345])
#### Changed Presets
* Add `support` & `colour` fields to Letter Box preset ([#1005], thanks [@mnalis])
* Rename `vending=sweets` to Candy Vending Machine ([#1038], thanks [@arch0345])
* Change name of `traffic_calming=island` preset to Traffic Calming Island ([#1074], thanks [@ireun])
#### New and Changed Fields
* Add field for the type of roller coaster tracks ([#985], thanks [@arch0345])
* Add field for `opening_hours:drive_through` ([#999], thanks [@arch0345])
* Add field to specify types of books available at Public Bookcases ([#1001], thanks [@danieldegroot2]), as well as in Libraries and Book Shops
#### Regional Presets and Fields
* Add field for the `fhrs:id` reference code for food establishments in the UK (, thanks [@Cj-Malone])
* Disallow leading zeros in `gnis:feature_id` field ([#1007], thanks [@watmildon])
* Specify `crossing:markings` types in Poland ([#1030], thanks [@Zaczero])
* Add field for `ref:edubase` reference code for schools (and similar facilities) in the UK ([#1000], thanks [@arrival-spring])
#### Bugfixes
* Allow Ferris Wheels to be mapped as areas ([#989], thanks [@andreadecorte])
#### Documentation and Other Changes
* Don't lowercase hashtags of changesets ([#1080])

[#985]: https://github.com/openstreetmap/id-tagging-schema/pull/985
[#987]: https://github.com/openstreetmap/id-tagging-schema/pull/987
[#988]: https://github.com/openstreetmap/id-tagging-schema/pull/988
[#989]: https://github.com/openstreetmap/id-tagging-schema/pull/989
[#999]: https://github.com/openstreetmap/id-tagging-schema/pull/999
[#1000]: https://github.com/openstreetmap/id-tagging-schema/pull/1000
[#1001]: https://github.com/openstreetmap/id-tagging-schema/pull/1001
[#1005]: https://github.com/openstreetmap/id-tagging-schema/pull/1005
[#1007]: https://github.com/openstreetmap/id-tagging-schema/pull/1007
[#1020]: https://github.com/openstreetmap/id-tagging-schema/pull/1020
[#1030]: https://github.com/openstreetmap/id-tagging-schema/pull/1030
[#1038]: https://github.com/openstreetmap/id-tagging-schema/pull/1038
[#1069]: https://github.com/openstreetmap/id-tagging-schema/pull/1069
[#1074]: https://github.com/openstreetmap/id-tagging-schema/pull/1074
[#1080]: https://github.com/openstreetmap/id-tagging-schema/issues/1080
[@andreadecorte]: https://github.com/andreadecorte
[@watmildon]: https://github.com/watmildon
[@mnalis]: https://github.com/mnalis
[@arrival-spring]: https://github.com/arrival-spring
[@ireun]: https://github.com/ireun


# 6.5.0
##### 2023-Dec-15

#### New Presets
* Add preset for `memorial=stolperstein` with `memorial:addr` field ([#964], thanks [@tordans])
* Add presets for `amenity=baking_oven` and `building=bakehouse` ([#975], thanks [@N-45div])
* Add preset for `man_made=satellite_dish` ([#976], thanks [@N-45div])
* Add preset for "Unspecified Traffic Sign" ([#984], thanks [@tordans])
* Add presets for Optical and Radio Telescopes
* Add Adventure Park preset for `sport=climbing_adventure` ([#1051], thanks [@arch0345])
* Add preset for `building=riding_hall` ([#1048], thanks [@Hufkratzer])
* Add preset for `amenity=loading_dock` and corresponding `dock:*` attribute fields ([#1043], thanks [@arch0345])
* Add Funeral Service Hall preset ([#1045], thanks [@arch0345])
* Add Switchgear preset ([#1059], thanks [@arch0345])
#### Changed Presets
* Drop undocumented/deprecated fields of the `tourism=trail_riding_station` preset
* Improve equestrian search terms ([#1055], thanks [@Hufkratzer])
#### New and Changed Fields
* Add `riding_hall` as an option to the "building type" field
* Change label of `brewery` field to "Sold Beer Brands" ([#1047], thanks [@mcliquid])
#### Regional Presets and Fields
* Use `highway=path` as base tag for Cycle & Foot Path in Israel ([#1058], thanks [@zstadler])
#### Deprecated Tags
* Replace `memorial:type=stolperstein` with `memorial=stolperstein` ([#964], thanks [@tordans])
* Replace `door=loadingdock` with `amenity=loading_dock` ([#1043], thanks [@arch0345])
#### Bugfixes
* Allow Log Flume to be mapped as a line ([#980])
* Fix icons for `fast_food=bagel` and `fast_food=wings` presets ([#1057], thanks [@arch0345])
* Fix typo `pancake` in tag value for `cuisine` field ([#1063], thanks [@matkoniecz])
#### Documentation and Other Changes
* Upgrade to schema-builder v6.4 (which offers slightly enhanced taginfo output)

[#964]: https://github.com/openstreetmap/id-tagging-schema/pull/964
[#975]: https://github.com/openstreetmap/id-tagging-schema/issues/975
[#976]: https://github.com/openstreetmap/id-tagging-schema/issues/976
[#980]: https://github.com/openstreetmap/id-tagging-schema/issues/980
[#984]: https://github.com/openstreetmap/id-tagging-schema/pull/984
[#1043]: https://github.com/openstreetmap/id-tagging-schema/pull/1043
[#1045]: https://github.com/openstreetmap/id-tagging-schema/pull/1045
[#1047]: https://github.com/openstreetmap/id-tagging-schema/pull/1047
[#1048]: https://github.com/openstreetmap/id-tagging-schema/pull/1048
[#1051]: https://github.com/openstreetmap/id-tagging-schema/pull/1051
[#1055]: https://github.com/openstreetmap/id-tagging-schema/pull/1055
[#1057]: https://github.com/openstreetmap/id-tagging-schema/pull/1057
[#1058]: https://github.com/openstreetmap/id-tagging-schema/pull/1058
[#1059]: https://github.com/openstreetmap/id-tagging-schema/pull/1059
[#1063]: https://github.com/openstreetmap/id-tagging-schema/pull/1063
[@N-45div]: https://github.com/N-45div
[@mcliquid]: https://github.com/mcliquid
[@zstadler]: https://github.com/zstadler


# schema-builder 6.4.0
##### 2023-Aug-25

* Improve documentation of: Field inheritance ([#104]), Icons ([#103]), TagInfo output ([#102]), tag deprecations ([#105]), thanks [@tordans]
* Enhance taginfo output: mention used special characters in the project description which are used in tag descriptions, resolve labels of presets/fields which use cross-referenced strings, include discarded tags in taginfo output

[#102]: https://github.com/ideditor/schema-builder/pull/102
[#103]: https://github.com/ideditor/schema-builder/pull/103
[#104]: https://github.com/ideditor/schema-builder/pull/104
[#105]: https://github.com/ideditor/schema-builder/pull/105


# 6.4.1
##### 2023-Aug-16

* Update distribution files and translations from Transifex.


# 6.4.0
##### 2023-Aug-16

#### New Presets
* Add EV Charging Point preset for `man_made=charge_point` ([#896], thanks [@arch0345])
* Add preset for Milk Churn Stands ([#869], thanks [@arch0345])
* Add preset for Rice Shops ([#944], thanks [@govvin])
* Add preset for `boundary=hazard` (Hazardous Area) ([#952], thanks [@arch0345])
* Add preset for Tree Stumps (`natural=tree_stump`) ([#957], thanks [@tordans])
* Add preset for Hooka Lounge / Shisha Bar (`amenity=hookah_lounge`) ([#961], thanks [@kjonosm])
* Add preset for Pasta Stores ([#930], thanks [@govvin])
* Add presets for taxi stands which do not use "regular" cars, like Auto/Cycle Riskshaw Stands and Motorcycle Taxi Stands ([#946], thanks [@govvin])
* Add specific presets for Trees which have the tags `leaf_cycle`/`leaf_type` mapped ([#956])
#### Changed Presets
* Add field to specify the type of a `house` ([#921], thanks [@arch0345])
* Allow Drinking Water to be mapped on vertices ([#925], thanks [@arch0345])
* Rename preset for Trash Cans and Recycling Bins ([#938], thanks [@arch0345])
* Add `direction` field to Emergency Bay preset
* Add more fields to Parcel Locker preset for the tags: `wheelchair`, `indoor` ([#940]), `collection_times`, `surveillance`
* Rename preset for `military=danger_area` to Military Danger Area ([#952], thanks [@arch0345])
* Use generic traffic sign icon for `traffic_sign=maxspeed` ([#968], thanks [@tordans])
#### New and Changed Fields
* Add fields for `maxlength` and `maxaxleload` ([#911], thanks [@arch0345]), rename fields for `maxheight`, `maxwidth` and `maxstay` to be consistent with each other
* Add options (translatable strings) to fields for the following tags: `vending`, `tomb`, `telecom`, `social_facility:for`, `healthcare`, `military_service`, `marker` ([#923], [#924], [#933], [#934], [#935], [#972], [#973], thanks [@kjonosm])
* Add more values to the `sport` field ([#969], thanks [@kjonosm])
* Add `fine_gravel` as a value to the `surface` field ([#967], thanks [@kjonosm])
* Change field for the `ramp` tag from checkbox to `combo`, add option `separate` ([#939], thanks [@arch0345])
* Add field to specify the type of vehicle at taxi stands ([#946], thanks [@govvin])
#### Regional Presets and Fields
* Philippines: Create preset for Barangay Halls ([#932], thanks [@govvin])
* US, Canada, Liberia: Use _square_ icon for `traffic:sign=maxspeed`
#### Other Changes
* Don't always also show the Wikipedia field when the `wikidata` tag is set on an object
* Drop field for `opening_hours:covid19` ([#963])
#### Bugfixes
* Fix tag used for Barbeque Restaurants from the (incorrect) value `cuisine=barbeque` to `cuisine=barbecue` ([#943])
* Fix documentation _reference_ of `parking:*:orientation` field
#### Documentation and Other Changes
* Update `prettier` to v3

[#869]: https://github.com/openstreetmap/id-tagging-schema/issues/869
[#896]: https://github.com/openstreetmap/id-tagging-schema/issues/896
[#911]: https://github.com/openstreetmap/id-tagging-schema/pull/911
[#921]: https://github.com/openstreetmap/id-tagging-schema/pull/921
[#923]: https://github.com/openstreetmap/id-tagging-schema/pull/923
[#924]: https://github.com/openstreetmap/id-tagging-schema/pull/924
[#925]: https://github.com/openstreetmap/id-tagging-schema/pull/925
[#930]: https://github.com/openstreetmap/id-tagging-schema/issues/930
[#932]: https://github.com/openstreetmap/id-tagging-schema/pull/932
[#933]: https://github.com/openstreetmap/id-tagging-schema/pull/933
[#934]: https://github.com/openstreetmap/id-tagging-schema/pull/934
[#935]: https://github.com/openstreetmap/id-tagging-schema/pull/935
[#938]: https://github.com/openstreetmap/id-tagging-schema/pull/938
[#939]: https://github.com/openstreetmap/id-tagging-schema/pull/939
[#940]: https://github.com/openstreetmap/id-tagging-schema/issues/940
[#942]: https://github.com/openstreetmap/id-tagging-schema/issues/942
[#943]: https://github.com/openstreetmap/id-tagging-schema/issues/943
[#944]: https://github.com/openstreetmap/id-tagging-schema/pull/944
[#946]: https://github.com/openstreetmap/id-tagging-schema/pull/946
[#952]: https://github.com/openstreetmap/id-tagging-schema/pull/952
[#956]: https://github.com/openstreetmap/id-tagging-schema/pull/956
[#957]: https://github.com/openstreetmap/id-tagging-schema/pull/957
[#961]: https://github.com/openstreetmap/id-tagging-schema/pull/961
[#963]: https://github.com/openstreetmap/id-tagging-schema/issues/963
[#967]: https://github.com/openstreetmap/id-tagging-schema/pull/967
[#968]: https://github.com/openstreetmap/id-tagging-schema/pull/968
[#969]: https://github.com/openstreetmap/id-tagging-schema/pull/969
[#972]: https://github.com/openstreetmap/id-tagging-schema/pull/972
[#973]: https://github.com/openstreetmap/id-tagging-schema/pull/973
[@govvin]: https://github.com/govvin


# 6.3.0
##### 2023-Jun-02
#### :mega: Release Highlights
* Support alternative tagging of Phone, Fax, Email and Website fields using the `contact:*` tagging schema ([#905])
#### New Presets
* Add "Yacht Berths" preset ([#899])
#### Changed Presets
* Add "Ramen Shop" as alias to Ramen Restaurant, and refine its search terms
* Use more specific car icons for presets: Driving School, (Used) Car Dealer ([#902], thanks [@tiptoptom])
* Add additional fields to `man_made=watermill` and `man_made=windmill` presets and show `start_date` field by default
* Switch to Ford icon from Röntgen icon set
#### New and Changed Fields
* Add field for `bicycle_road` tag (see [#888])
* Add field for `building:colour` tag ([#904])
* Add field to switch between Yacht Berths and Marina by checkbox (`seamark:harbour:category` tag) ([#899])
* Add field for Mobile Phone number (`mobile`/`contact:mobile`)
* Add Bridge Number field ([#912], thanks [@arch0345])
#### Regional Presets and Fields
* BE, NL: Add field for `cyclestreet` tag ([#888], thanks [@pietervdvn])
* BG: Only show relevant values for crossing markings ([#891], thanks [@Dimitrar5555])
* DE,AT,CH: Only show relevant values for crossing markings
* JP: Update placeholders for Japanese address schema ([#907])
#### Bugfixes
* Offer `crossing:markings` field in all relevant `crossing/*/traffic_signals` presets ([#908])
* Make unspecified Pedestrian Crossing (line preset) searchable ([#889], thanks [@Dimitrar5555])
* Drop `construction` subtag when preset is changed away from a Construction preset ([#903])
* Allow `barrier=log` preset on "standalone" points ([#898])
* Drop `segregated` tag when changing away from Cycle+Foot Path preset ([#910])
#### Documentation and Other Changes
* Create template for regional crossing:markings fields
* Upgrade to schema-builder [v6.3](https://github.com/ideditor/schema-builder/blob/main/CHANGELOG.md#630): Allows to specify alternative keys for text, number, tel, email and url fields.

[#888]: https://github.com/openstreetmap/id-tagging-schema/pull/888
[#889]: https://github.com/openstreetmap/id-tagging-schema/pull/889
[#898]: https://github.com/openstreetmap/id-tagging-schema/issues/898
[#899]: https://github.com/openstreetmap/id-tagging-schema/pull/899
[#891]: https://github.com/openstreetmap/id-tagging-schema/pull/891
[#902]: https://github.com/openstreetmap/id-tagging-schema/pull/902
[#903]: https://github.com/openstreetmap/id-tagging-schema/issues/903
[#904]: https://github.com/openstreetmap/id-tagging-schema/issues/904
[#905]: https://github.com/openstreetmap/id-tagging-schema/issues/905
[#907]: https://github.com/openstreetmap/id-tagging-schema/issues/907
[#908]: https://github.com/openstreetmap/id-tagging-schema/issues/908
[#910]: https://github.com/openstreetmap/id-tagging-schema/issues/910
[#912]: https://github.com/openstreetmap/id-tagging-schema/pull/912
[@pietervdvn]: https://github.com/pietervdvn
[@Dimitrar5555]: https://github.com/Dimitrar5555


# schema-builder 6.3.0
##### 2023-May-23

* Allow to specify alternative keys for `text`, `number`, `tel`, `email` and `url` fields. ([#98])
* Fix regression to make the project work on Windows ([#97], thanks [@k-yle])

[#97]: https://github.com/ideditor/schema-builder/pull/97
[#98]: https://github.com/ideditor/schema-builder/pull/98


# 6.2.0
##### 2023-May-05

#### New Presets
* Add presets for Georgian and Ukrainian restaurants ([#857], thanks [@matkoniecz])
* Add preset for `shop=honey` ([#1], [#878], thanks [@matkoniecz])
* Add Ramen Restaurant preset ([#880], thanks [@arch0345])
* Add Frozen Yogurt Shop preset ([#881], thanks [@arch0345])
* Add Chicken Wings Fast Food preset ([#883], thanks [@arch0345])
* Add Bagel Fast Food preset ([#882], thanks [@arch0345])
#### Changed Presets
* Enable tagging unspecific crossings ([#837], [#834], thanks [@matkoniecz])
* Add contact:facebook field to POI presets ([#859], thanks [@Cj-Malone])
* Add _white goods_ as search term to `shop=appliance` preset ([#864], thanks [@matkoniecz])
* Add _Pedestrian Island_ as an alias of the `footway=traffic_island` preset ([#865], thanks [@Dimitar5555])
* Rename `amenity=kneipp_water_cure` preset to _Kneipp Facility_ ([#866])
* Improve search terms of `horse_riding` preset ([#868], thanks [@Hufkratzer])
* Improve search terms of advertisement devices ([#867], thanks [@matkoniecz])
* Improve search terms of Pulmonologist ([#872], thanks [@matkoniecz])
* Add "Obstetrician" as synonym to Gynecologist and improve the preset's search terms ([#873], [#789], thanks [@matkoniecz])
* Add "bus terminal" as search term to Bus Station preset ([#890], thanks [@Dimitar5555])
* Improve terms and add "Clinical Psychologist" as an alias to Psychotherapist preset ([#877])
#### New and Changed Fields
* Rename sport=equestrian to "Equestrian Sports" ([#855], thanks [@Hufkratzer])
* Add additional cuisine values ([#857], thanks [@matkoniecz])
* Add strings for values of `kneipp_water_cure:*` subtags ([#866])
* Change Gender field to a `manyCombo` field ([#895])
* Restrict values of the Gender field for hairdressers to female/male ([#894])
* Use translated strings of the `sport` field also in its subfields (e.g. `sport_ice`, `sport_racing*`)
#### Deprecated Tags
* Replace ~~`survey_date`~~ with `survey:date` ([#860], thanks [@Marc-marc-marc])
* Suggest to remove `highway=crossing` when `crossing=no` ([#863])
#### Bugfixes
* Don't assume a `kerb` tag implies being a barrier, as it can also be used as an attribute of a `highway=crossing` vertex ([#858], [#862])
* Allow `highway=elevator` on areas and standalone nodes ([#870])
* Fix match priorities for Crossing and Speed Table presets ([#863])
* Upgrade (deprecated) `shop=organic` to `shop=yes + organic=only` (instead of `shop=supermarket + organic=only`) ([#884], thanks [@matkoniecz])
#### Documentation and Other Changes
* Clean up presets with fields included as both `fields` and `moreFields`
* Consolidate optional fields of "POI" presets into "template presets"

[#1]: https://github.com/openstreetmap/id-tagging-schema/issues/1
[#789]: https://github.com/openstreetmap/id-tagging-schema/issues/789
[#834]: https://github.com/openstreetmap/id-tagging-schema/issues/834
[#858]: https://github.com/openstreetmap/id-tagging-schema/issues/858
[#863]: https://github.com/openstreetmap/id-tagging-schema/issues/863
[#866]: https://github.com/openstreetmap/id-tagging-schema/issues/866
[#870]: https://github.com/openstreetmap/id-tagging-schema/issues/870
[#877]: https://github.com/openstreetmap/id-tagging-schema/issues/877
[#894]: https://github.com/openstreetmap/id-tagging-schema/issues/894
[#895]: https://github.com/openstreetmap/id-tagging-schema/issues/895
[#837]: https://github.com/openstreetmap/id-tagging-schema/pull/837
[#855]: https://github.com/openstreetmap/id-tagging-schema/pull/855
[#857]: https://github.com/openstreetmap/id-tagging-schema/pull/857
[#859]: https://github.com/openstreetmap/id-tagging-schema/pull/859
[#860]: https://github.com/openstreetmap/id-tagging-schema/pull/860
[#862]: https://github.com/openstreetmap/id-tagging-schema/pull/862
[#864]: https://github.com/openstreetmap/id-tagging-schema/pull/864
[#865]: https://github.com/openstreetmap/id-tagging-schema/pull/865
[#867]: https://github.com/openstreetmap/id-tagging-schema/pull/867
[#868]: https://github.com/openstreetmap/id-tagging-schema/pull/868
[#872]: https://github.com/openstreetmap/id-tagging-schema/pull/872
[#873]: https://github.com/openstreetmap/id-tagging-schema/pull/873
[#878]: https://github.com/openstreetmap/id-tagging-schema/pull/878
[#880]: https://github.com/openstreetmap/id-tagging-schema/pull/880
[#881]: https://github.com/openstreetmap/id-tagging-schema/pull/881
[#882]: https://github.com/openstreetmap/id-tagging-schema/pull/882
[#883]: https://github.com/openstreetmap/id-tagging-schema/pull/883
[#884]: https://github.com/openstreetmap/id-tagging-schema/pull/884
[#890]: https://github.com/openstreetmap/id-tagging-schema/pull/890
[@Cj-Malone]: https://github.com/Cj-Malone


# 6.1.0
##### 2023-Apr-03

#### :mega: Release Highlights
* On github, automated preview instances of iD will be deployed for tagging PRs
#### New Presets
* Add presets for Korean and Spanish Restaurants ([#815], thanks [@andrewharvey])
* Add preset for `man_made=quay` ([#810], thanks [@jdhoek])
* Add Track & Field presets ([#817], thanks [@arch0345])
* Add preset for `natural=peninsula` ([#798], [#844], thanks [@harahu])
* Add preset for `emergency=fire_service_inlet` ([#806], thanks [@tiptoptom])
* Add preset for Scout Group ([#836], thanks [@tiptoptom])
#### Changed Presets
* Add a field for the tag `website:menu` to amenties like Restaurants, Cafes, etc.  ([#803], thanks [@tognee])
* Rename `military=danger_area` preset to "Danger Zone, Access Prohibited" ([#792], thanks [@emersonveenstra])
* Add terms "cat/dog grooming" to Pet Groomer preset ([#811], thanks [@matkoniecz])
* Use `amenity=dancing_school` tag for Dance Studio preset
* Add `flashing_lights` field to `crossing=uncontrolled` ([#827], thanks [@Dimitar5555])
* Make `shop=vacant` preset searchable ([#828], thanks [@Dimitar5555])
* Hide `shop=hobby` preset and add _hobby_ as search term to related Shop presets ([#24], [#821], [#823], thanks [@matkoniecz])
* Make `barrier=log` preset searchable ([#615], [#822], thanks [@matkoniecz])
* More dedicated icon for Sign Maker, `shop=frozen_food` and Castle presets ([#839], [#840], [#849], thanks [@matkoniecz])
* Add additional search terms to Billboard preset ([#848], thanks [@matkoniecz])
#### New and Changed Fields
* Drop value `community` from `postbox:type` field ([#805], thanks [@kjonosm])
* Add translatable strings for fields: `historic`, `diplomatic`, `consulate`, `dock`, `collector` ([#813], [#841], [#843], [#852], [#853], thanks [@kjonosm])
* Add field for `dance:teaching=yes/no` tag
* Add more values of `sport` field ([#812], thanks [@kjonosm])
* Add fields for `fire_mains` and `fire_sprinkler` ([#806], thanks [@tiptoptom])
* Update tag of Orientation field for Street Side Parking preset from `parking:orientation` to `orientation` ([#673], thanks [@tordans])
* Specify cons for some `shelter_type` values ([#851])
#### Deprecated Tags
* Add recently deprecated tags ([#807], thanks [@kjonosm]):
    * ~~`amenity=lifeboat-station`~~ :arrow_right: `emergency=water_rescue`
    * ~~`emergency=lifeboat_station`~~ :arrow_right: `emergency=water_rescue`
    * ~~`emergency=marine_rescue`~~ :arrow_right: `emergency=water_rescue`
    * ~~`emergency_service=air`~~ :arrow_right: `emergency=air_rescue_service`
    * ~~`emergency=dry_riser_inlet`~~ :arrow_right: `emergency=fire_service_inlet`+ `fire_mains=dry`
    * ~~`emergency=sprinkler_connection`~~ :arrow_right: `emergency=fire_service_inlet`+ `fire_sprinkler=yes`
* Remove disputed deprecation of `amenity=dancing_school` ([#814], thanks [@matkoniecz])
* Update Utility Pole preset and add relevant deprecations ([#830], [#211], thanks [@Dimitar5555]):
    * ~`communication=pole`~ :arrow_right: `man_made=utility_pole` + `utility=telecom`
    * ~`telephone=pole`~ :arrow_right: `man_made=utility_pole` + `utility=telecom`
    * ~`telecom=pole`~ :arrow_right: `man_made=utility_pole` + `utility=telecom`
    * ~`pstn=pole`~ :arrow_right: `man_made=utility_pole` + `utility=telecom`
* ~`parking:orientation=*`~ :arrow_right: `orientation=*` ([#673], thanks [@tordans])
#### Bugfixes
* Fix tag of (hidden) generic Pipeline Feature preset
* Avoid lowercasing Destination field on one-ways ([#829], thanks [@1ec5])
#### Documentation and Other Changes
* Extend documentation section about translating ([#825], thanks [@tordans])
* Create [CONTRIBUTING](./CONTRIBUTING.md) page
* Add a `.nvmrc` file
* Bump dependencies: `prettier` to v2.8.6, `schema-builder` to v6.2

[#24]: https://github.com/openstreetmap/id-tagging-schema/issues/24
[#211]: https://github.com/openstreetmap/id-tagging-schema/issues/211
[#615]: https://github.com/openstreetmap/id-tagging-schema/issues/615
[#673]: https://github.com/openstreetmap/id-tagging-schema/pull/673
[#792]: https://github.com/openstreetmap/id-tagging-schema/pull/792
[#798]: https://github.com/openstreetmap/id-tagging-schema/issues/798
[#800]: https://github.com/openstreetmap/id-tagging-schema/pull/800
[#803]: https://github.com/openstreetmap/id-tagging-schema/pull/803
[#805]: https://github.com/openstreetmap/id-tagging-schema/pull/805
[#806]: https://github.com/openstreetmap/id-tagging-schema/pull/806
[#807]: https://github.com/openstreetmap/id-tagging-schema/pull/807
[#810]: https://github.com/openstreetmap/id-tagging-schema/pull/810
[#811]: https://github.com/openstreetmap/id-tagging-schema/pull/811
[#812]: https://github.com/openstreetmap/id-tagging-schema/pull/812
[#813]: https://github.com/openstreetmap/id-tagging-schema/pull/813
[#814]: https://github.com/openstreetmap/id-tagging-schema/pull/814
[#815]: https://github.com/openstreetmap/id-tagging-schema/pull/815
[#817]: https://github.com/openstreetmap/id-tagging-schema/pull/817
[#821]: https://github.com/openstreetmap/id-tagging-schema/pull/821
[#822]: https://github.com/openstreetmap/id-tagging-schema/pull/822
[#823]: https://github.com/openstreetmap/id-tagging-schema/pull/823
[#825]: https://github.com/openstreetmap/id-tagging-schema/pull/825
[#827]: https://github.com/openstreetmap/id-tagging-schema/pull/827
[#828]: https://github.com/openstreetmap/id-tagging-schema/pull/828
[#829]: https://github.com/openstreetmap/id-tagging-schema/pull/829
[#830]: https://github.com/openstreetmap/id-tagging-schema/pull/830
[#836]: https://github.com/openstreetmap/id-tagging-schema/pull/836
[#839]: https://github.com/openstreetmap/id-tagging-schema/pull/839
[#840]: https://github.com/openstreetmap/id-tagging-schema/pull/840
[#841]: https://github.com/openstreetmap/id-tagging-schema/pull/841
[#843]: https://github.com/openstreetmap/id-tagging-schema/pull/843
[#844]: https://github.com/openstreetmap/id-tagging-schema/pull/844
[#848]: https://github.com/openstreetmap/id-tagging-schema/pull/848
[#849]: https://github.com/openstreetmap/id-tagging-schema/pull/849
[#851]: https://github.com/openstreetmap/id-tagging-schema/issues/851
[#852]: https://github.com/openstreetmap/id-tagging-schema/pull/852
[#853]: https://github.com/openstreetmap/id-tagging-schema/pull/853
[@tognee]: https://github.com/tognee
[@emersonveenstra]: https://github.com/emersonveenstra
[@tiptoptom]: https://github.com/tiptoptom
[@harahu]: https://github.com/harahu


# schema-builder 6.2.0
##### 2023-Mar-21

* Produce transifex developer notes also for options of multi-key fields and fields with title/description strings ([#92])
* Extend transifex developer notes for regional presets/fields ([#93])

[#92]: https://github.com/ideditor/schema-builder/pull/92
[#93]: https://github.com/ideditor/schema-builder/pull/93


# schema-builder 6.1.0
##### 2023-Mar-14

* Update `teamki` URLs to new repository organization
* Bump `glob` dependency to v9.3
* Move documentation about icons to a separate page


# 6.0.0
##### 2023-Mar-02

#### Schema Changes
* Upgrade to the schema-builder [version 6](https://github.com/ideditor/schema-builder/blob/main/CHANGELOG.md#600)
  * :warning: Field type `cycleway` is replaced with new `directionalCombo` field
  * :warning: Adds new `date` field type
  * :warning: Introduces the use of icons from the [Röntgen icon set](https://github.com/enzet/map-machine#r%C3%B6ntgen-icon-set)
  * Allows to specify icons for values of combo fields
#### New Presets
* Add most popular alternative medicine practitioners ([#731], thanks [@westnordost])
* Add preset for `office=engineer` ([#639], thanks [@kjonosm])
* Add preset for `shop=nuts` ([#774], thanks [@kjonosm])
* Add preset for `entrance=staircase` ([#228], thanks [@kjonosm])
* Add preset for `railway=turntable` ([#783], thanks [@k-yle])
* Add preset for "other" advertising devices
* Add Senior Assisted Living Facility preset ([#787], thanks [@arch0345])
* Add presets for specific Street Cabinets
* Add presets for Psychiatrist and Child Psychiatrist
* Add preset for Depots (`industrial=depot`) ([#784], thanks [@k-yle])
* Add preset for `amenity=stripclub` ([#648], thanks [@EvanCarroll])
* Add preset for Dialysis Center ([#795], thanks [@arch0345])
#### Changed Presets
* Make natural wood points unsearchable ([#755], thanks [@arch0345])
* Rename `attraction=big_wheel` to Ferris Wheel
* Use Rötgen icons for presets of: Cranes, Diving Platform, City Limit Sign, Turning Loop, (Water) Slide
* Allow to specify Therapist offices more precisely by adding `healthcare` fields
* Add `crossing:markings=yes` as the default value to any newly created Marked Crossings (leave existing objects with `crossing=uncontrolled` as they are)
* Offer the `bunker_type` field also on the (hidden) `building=bunker` preset
* Add `ref` field to Sports Pitch preset ([#766], thanks [@arch0345])
* Include additional fields on the Rest Area preset ([#773], thanks [@kjonosm])
* Move `access_simple` to main fields for AEDs ([#786], thanks [@FloEdelmann])
* Don't warn when `landuse=industrial` is mapped as a point ([#776], thanks [@Lonerat])
* Allow Cemeteries to be mapped as points
* Add terms (polo/rodeo) for `sport=equestrian` preset ([#780], thanks [@arch0345])
* Allow "Totem" and "Poser Box" advertising presets to be mapped as a line ([#785], thanks [@k-yle])
* Rename `shop=pet_grooming` preset to Pet Groomer ([#790], thanks [@matkoniecz])
#### New and Changed Fields
* Switch type of various fields to `date`: `check_date`, `opening_date`, `start_date`, `survey:date`, `wreck:date_sunk`
* Add translatable strings for the fields `substance` ([#737]), `material` ([#735]), `memorial` ([#734]), `barrier type` ([#709]), `archaeological_site` ([#707]), `bath:type` ([#742]), `sport` ([#747]), `attraction` ([#756]), `waste` ([#758]), `office` ([#761]), `resource` ([#760]), `clothes` ([#763]), `building` ([#764]) (thanks [@kjonosm])
* Add fields for `parking:both|left|right` and `parking:both|left|right:orientation` ([#744])
* Add more options to the `parking` field: `on_kerb`, `half_on_kerb` and `shoulder` ([#672])
* Add field for `lift_gate:type` ([#711], thanks [@arch0345])
* Add fields `tents`, `caravans`, `static_caravans`, `picnic_table`, and `nudism` to Camp Site preset ([#749], [#750], [#750], [#751], [#752], thanks [@kjonosm])
* Use Rötgen icons for fields `crane:type`, `leaf_type`, `design` (of power poles and towers), `traffic_calming`, `volcano:type`, `volcano:status` and `tower:construction`
* Specify icons for crossing markings
* Add regional and universal field for `ref:linz:place_id` ([#781], thanks [@k-yle])
* Add `message` field for advertising presets ([#785], thanks [@k-yle])
#### Deprecated Tags
* Upgrade most values of the ~~`street_cabinet`~~ subtag to use `utility` instead ([#777], thanks [@kjonosm]) and hide `street_cabinet` field
* Deprecate value `none` of Cycleway tags ([#796], thanks [@Dimitar5555])
#### Documentation and Other Changes
* Add Railway Route to Routes category ([#782], thanks [@k-yle])
* Add a link to the page with the list of projects which use this repository to the readme ([#802])


[#228]: https://github.com/openstreetmap/id-tagging-schema/issues/228
[#639]: https://github.com/openstreetmap/id-tagging-schema/issues/639
[#648]: https://github.com/openstreetmap/id-tagging-schema/pull/648
[#670]: https://github.com/openstreetmap/id-tagging-schema/issues/670
[#672]: https://github.com/openstreetmap/id-tagging-schema/pull/672
[#707]: https://github.com/openstreetmap/id-tagging-schema/pull/707
[#709]: https://github.com/openstreetmap/id-tagging-schema/pull/709
[#711]: https://github.com/openstreetmap/id-tagging-schema/pull/711
[#731]: https://github.com/openstreetmap/id-tagging-schema/pull/731
[#732]: https://github.com/openstreetmap/id-tagging-schema/pull/732
[#734]: https://github.com/openstreetmap/id-tagging-schema/pull/734
[#735]: https://github.com/openstreetmap/id-tagging-schema/pull/735
[#737]: https://github.com/openstreetmap/id-tagging-schema/pull/737
[#742]: https://github.com/openstreetmap/id-tagging-schema/pull/742
[#744]: https://github.com/openstreetmap/id-tagging-schema/pull/744
[#747]: https://github.com/openstreetmap/id-tagging-schema/pull/747
[#749]: https://github.com/openstreetmap/id-tagging-schema/pull/749
[#750]: https://github.com/openstreetmap/id-tagging-schema/pull/750
[#751]: https://github.com/openstreetmap/id-tagging-schema/pull/751
[#752]: https://github.com/openstreetmap/id-tagging-schema/pull/752
[#755]: https://github.com/openstreetmap/id-tagging-schema/pull/755
[#756]: https://github.com/openstreetmap/id-tagging-schema/pull/756
[#758]: https://github.com/openstreetmap/id-tagging-schema/pull/758
[#760]: https://github.com/openstreetmap/id-tagging-schema/pull/760
[#761]: https://github.com/openstreetmap/id-tagging-schema/pull/761
[#763]: https://github.com/openstreetmap/id-tagging-schema/pull/763
[#764]: https://github.com/openstreetmap/id-tagging-schema/pull/764
[#766]: https://github.com/openstreetmap/id-tagging-schema/pull/766
[#773]: https://github.com/openstreetmap/id-tagging-schema/pull/773
[#774]: https://github.com/openstreetmap/id-tagging-schema/pull/774
[#776]: https://github.com/openstreetmap/id-tagging-schema/pull/776
[#777]: https://github.com/openstreetmap/id-tagging-schema/pull/777
[#780]: https://github.com/openstreetmap/id-tagging-schema/pull/780
[#781]: https://github.com/openstreetmap/id-tagging-schema/pull/781
[#782]: https://github.com/openstreetmap/id-tagging-schema/pull/782
[#783]: https://github.com/openstreetmap/id-tagging-schema/pull/783
[#784]: https://github.com/openstreetmap/id-tagging-schema/pull/784
[#785]: https://github.com/openstreetmap/id-tagging-schema/pull/785
[#786]: https://github.com/openstreetmap/id-tagging-schema/pull/786
[#787]: https://github.com/openstreetmap/id-tagging-schema/pull/787
[#790]: https://github.com/openstreetmap/id-tagging-schema/pull/790
[#795]: https://github.com/openstreetmap/id-tagging-schema/pull/795
[#796]: https://github.com/openstreetmap/id-tagging-schema/pull/796
[#802]: https://github.com/openstreetmap/id-tagging-schema/pull/802
[@Lonerat]: https://github.com/Lonerat
[@UKChris-osm]: https://github.com/UKChris-osm


# schema-builder 6.0.1
##### 2023-Jan-20

* Fix bug in validation of `prerequisiteTag` values (v6.0.0 does falsely disallow requirements with only a `key` but neither `value` nor `valueNot`)


# 5.2.1

#### Bugfixes
* Revert restriction of Traffic Calming presets to vertices, which had unintended side effects with iD's validation mechanism ([#733])

[#733]: https://github.com/openstreetmap/id-tagging-schema/issues/733


# schema-builder 6.0.0
##### 2023-Jan-20

* :warning: Rename field type `cycleway` to `directionalCombo` ([#79], thanks [@tordans])
  * :warning: the tag keys of this field are now split into two separate parts: the `key` property contains the common (e.g. `*:both`) variant of the tag and the `keys` property is for the directional (e.g. `:left`/`:right`) subtags
* Introduce new `date` field type ([#76])
* Allow the `Röntgen` icon set to be used for icons ([#75])
* Allow to specify icons for values of combo fields ([#56])
* Fix JSON schema's type definition of `prerequisiteTag` ([#81], thanks [@tordans]) and `reference` property of fields

[#56]: https://github.com/ideditor/schema-builder/issues/56
[#75]: https://github.com/ideditor/schema-builder/issues/75
[#76]: https://github.com/ideditor/schema-builder/issues/76
[#79]: https://github.com/ideditor/schema-builder/issues/79
[#81]: https://github.com/ideditor/schema-builder/pull/81


# 5.2.0

#### Bugfixes
* Fix match score for "generic" office presets (closes [#661], thanks [@k-yle])
* Remove "line" geometry from lift gate ([#679])
* Allow `direction=forward/backward` only on vertices ([#684])
* Cycleway field: use `no` value instead of `none`
* Allow charging stations to be mapped as vertices ([#703])
* Don't add "surface=grass" to Driving Ranges ([#727])
#### New Presets
* Add preset for office=graphic_design ([#664], thanks [@k-yle])
* Add preset for Variable Message Signs ([#666], thanks [@k-yle])
* Add Mobile Home Park preset ([#696], thanks [@arch0345])
* Add preset for residential gardens ([#714], thanks [@mikaeldui])
* Add specialized presets for common physicians ([#718], thanks [@westnordost])
#### Changed Presets
* Add seamark tags to marine fuel & sewerage presets ([#663], thanks [@k-yle])
* Add `direction` field to presets for `railway=derail` and `aeroway=holding_position` ([#665], thanks [@k-yle])
* Restrict (most) Traffic Calming presets to vertices
* Add oneway field to cycleway crossing presets ([#667], [#668], thanks [@kjonosm])
* Add "GNIS Feature ID" field to waterway relation preset ([#687])
* Make name field for EV chargers optional ([#688])
* Add `layer=1` by default to Solar Panel Canopy objects ([#689], thanks [@arch0345])
* Add `drive_through` as (optional) field to Cafe preset ([#697], thanks [@arch0345])
* Add `operator:type` field to park related presets
([#698], thanks [@arch0345])
* Add `material` as field to the (Utility) Marker preset ([#704], thanks [@kesterlester])
#### New and Changed Fields
* Add strings for documented values of `water_source` for Hydrants
* Add missing values to `crane:type` field ([#662], thanks [@k-yle])
* Add new field for `shoes` tag (applies to the `shop=shoes` preset) ([#669], thanks [@jdabapo])
* Add field for `archaeological_site` ([#677], thanks [@kjonosm])
* Add translatable strings to `craft` field ([#692], thanks [@kjonosm])
* Add translatable strings to fields: `traffic_calming`, `artwork_type`, `board_type`, `bollard`, `basin`, `social_facility`, `utility` ([#699], [#700], [#701], [#702], [#710], [#712], [#713], thanks [@kjonosm])
* Add `notice` as a value of the `board_type` field
#### Deprecated Tags
* Replace ~~`site_type`~~ on `historic=archaeological_site` objects with `archaeological_site` ([#677], thanks [@kjonosm])
* Upgrade ~~`board_type=map`~~ to `information=map`
#### Documentation and Other Changes
* Reduce number of duplicate translatable strings, closes ([#686])
* Add Trolleybus Route preset to Routes category ([#724], thanks [@Dimitar5555])
* Update taginfo project description ([#726])
#### Development
* Bump schema-builder to v5.3

[#661]: https://github.com/openstreetmap/id-tagging-schema/pull/661
[#662]: https://github.com/openstreetmap/id-tagging-schema/pull/662
[#663]: https://github.com/openstreetmap/id-tagging-schema/pull/663
[#664]: https://github.com/openstreetmap/id-tagging-schema/pull/664
[#665]: https://github.com/openstreetmap/id-tagging-schema/pull/665
[#666]: https://github.com/openstreetmap/id-tagging-schema/pull/666
[#667]: https://github.com/openstreetmap/id-tagging-schema/pull/667
[#668]: https://github.com/openstreetmap/id-tagging-schema/pull/668
[#669]: https://github.com/openstreetmap/id-tagging-schema/pull/669
[#677]: https://github.com/openstreetmap/id-tagging-schema/issues/677
[#679]: https://github.com/openstreetmap/id-tagging-schema/pull/679
[#684]: https://github.com/openstreetmap/id-tagging-schema/pull/684
[#686]: https://github.com/openstreetmap/id-tagging-schema/issues/686
[#687]: https://github.com/openstreetmap/id-tagging-schema/issues/687
[#688]: https://github.com/openstreetmap/id-tagging-schema/issues/688
[#689]: https://github.com/openstreetmap/id-tagging-schema/pull/689
[#692]: https://github.com/openstreetmap/id-tagging-schema/pull/692
[#696]: https://github.com/openstreetmap/id-tagging-schema/pull/696
[#697]: https://github.com/openstreetmap/id-tagging-schema/pull/697
[#698]: https://github.com/openstreetmap/id-tagging-schema/pull/698
[#699]: https://github.com/openstreetmap/id-tagging-schema/pull/699
[#700]: https://github.com/openstreetmap/id-tagging-schema/pull/700
[#701]: https://github.com/openstreetmap/id-tagging-schema/pull/701
[#702]: https://github.com/openstreetmap/id-tagging-schema/pull/702
[#703]: https://github.com/openstreetmap/id-tagging-schema/issues/703
[#704]: https://github.com/openstreetmap/id-tagging-schema/pull/704
[#710]: https://github.com/openstreetmap/id-tagging-schema/pull/710
[#712]: https://github.com/openstreetmap/id-tagging-schema/pull/712
[#713]: https://github.com/openstreetmap/id-tagging-schema/pull/713
[#714]: https://github.com/openstreetmap/id-tagging-schema/pull/714
[#718]: https://github.com/openstreetmap/id-tagging-schema/pull/718
[#724]: https://github.com/openstreetmap/id-tagging-schema/pull/724
[#726]: https://github.com/openstreetmap/id-tagging-schema/issues/726
[#727]: https://github.com/openstreetmap/id-tagging-schema/issues/727
[@jdabapo]: https://github.com/jdabapo
[@kesterlester]: https://github.com/kesterlester
[@mikaeldui]: https://github.com/mikaeldui


# 5.1.1

#### Bugfixes
* Fix a bug causing `undefined` to be used as the tag key in the `structure` field ([#676])

[#676]: https://github.com/openstreetmap/id-tagging-schema/issues/676


# schema-builder 5.3.0
##### 2022-Dec-09

* Add requirement to json schema that either `key` or `keys` property must be present on (most) fields ([#78])
* Upgrade dependency `@transifex/api` to v5

[#78]: https://github.com/ideditor/schema-builder/pull/78


# 5.1.0

#### :mega: Release Highlights
* Add support for new `crossing:markings` tag of foot/cycle crossing ([#590])
#### Bugfixes
* Fix wrong tag key in Wheelchair Accessible Toilet field: instead of `:` it mistakenly contained the character `/` ([#656], thanks [@alanb43])
* Fix wrong default options for the `maxstay` field (it contained abbreviated time units, e.g. `15 min` instead of `15 minutes`) ([#652], thanks [@Zaczero])
* Values of the Currency field should not be converted to lowercase letters ([#654])
#### New Presets
* Add preset for Cycle Crossing With Traffic Signals ([#590])
* Add preset for Team Handball Court ([#636], thanks [@arch0345])
* Add preset for Diving Platform ([#637], thanks [@arch0345])
* Add preset for Pipeline Substation ([#640], thanks [@arch0345])
* Add presets for Gantry Crane and Portal Crane ([#649], thanks [@arch0345])
* Add preset for Gantry (`man_made=gantry`) ([#649], thanks [@arch0345])
* Add preset for Anchor Portal (`power=portal`) ([#649], thanks [@arch0345])
#### Changed Presets
* Switch Marked Crosswalk preset to use the `crossing=uncontrolled` tag instead of `crossing=marked` ([#590])
* Add additional search terms to the preset for `man_made=bridge` ([#634])
* Add additional search term "bike parking" to the Bicycle Parking preset
* Allow Viewpoints to be mapped as areas ([#650])
* Expand uses of the (unsupported special "wildcard" character) `*` in terms of some presets
#### New and Changed Fields
* Add fields for diameter (`rotor:diameter`) and height (`height:hub`) of wind turbines ([#241])
* Remove field for undocumented and (essentially) unused tag `water_volume` (was used on Fire Hydrant preset)
* Update `roof:colour` field to new `colour` field type ([#647])
* Add `cables` field to presets for Power Lines (`power=line` and `power=minor_line`) ([#645])
* Add field for the `structure` tag (used for example on power line towers and portals) ([#649], thanks [@arch0345])
#### Development
* Fix a bug which prevented `npm run translations` to run
* Upgrade schema-builder to version 5.2, updates transifex API to v3 (see also [iD#9375])
* Don't purge and re-fetch translations when running `npm run dist`: To do a "full" dist run – including updated translations – one can run `npm run dist translations` now
* Fix compatibility with Windows operating system (was a regression in v5.0.0) ([#655])

[iD#9375]: https://github.com/openstreetmap/iD/pull/9375
[#241]: https://github.com/openstreetmap/id-tagging-schema/pull/241
[#590]: https://github.com/openstreetmap/id-tagging-schema/pull/590
[#634]: https://github.com/openstreetmap/id-tagging-schema/issues/634
[#636]: https://github.com/openstreetmap/id-tagging-schema/pull/636
[#637]: https://github.com/openstreetmap/id-tagging-schema/pull/637
[#640]: https://github.com/openstreetmap/id-tagging-schema/pull/640
[#645]: https://github.com/openstreetmap/id-tagging-schema/issues/645
[#647]: https://github.com/openstreetmap/id-tagging-schema/issues/647
[#649]: https://github.com/openstreetmap/id-tagging-schema/pull/649
[#650]: https://github.com/openstreetmap/id-tagging-schema/issues/650
[#652]: https://github.com/openstreetmap/id-tagging-schema/pull/652
[#654]: https://github.com/openstreetmap/id-tagging-schema/issues/654
[#655]: https://github.com/openstreetmap/id-tagging-schema/issues/655
[#656]: https://github.com/openstreetmap/id-tagging-schema/pull/656
[@alanb43]: https://github.com/alanb43
[@Zaczero]: https://github.com/Zaczero


# schema-builder 5.2.2
##### 2022-Nov-28

* fix test and build commands on Windows OS (regression in v5.0.0) ([id-tagging-schema#655])

[id-tagging-schema#655]: https://github.com/openstreetmap/id-tagging-schema/issues/655


# schema-builder 5.2.1
##### 2022-Nov-18

* fix clearing the `dist` directory when running `buildDist` (regression in v5.2.0)


# schema-builder 5.2.0
##### 2022-Nov-18

* upgrade transifex API version to v3
* don't clear translations when running `buildDist` without translation settings


# 5.0.1

#### Bugfixes
* add missing `caseSensitive` property to many combo fields which require it


# 5.0.0

#### Schema Changes
* Upgrade to the schema-builder version 5 ([#598])
  * :warning: Introduces a new `colour` field type
  * :warning: Allows to cross-reference strings in presets and fields
#### New Presets
* Add a preset for Straits (`natural=strait`)
* Add a preset for Oxbow Lakes (`natural=water` + `water=oxbow`) ([#595], thanks [@kjonosm])
* Add a preset for Catenary Poles (`power=catenary_mast`) ([#593], thanks [@kjonosm])
* Add Fire Station Building preset ([#603], thanks [@arch0345])
* Add a Cafeteria preset ([#613], thanks [@Morion-Self])
* Add a Busway (`highway=busway`) preset ([#164], thanks [@kolgza])
* Add preset for the tag `man_made=tailings_pond`
* Add a preset for `highway=service` mapped as areas ([#463])
* Add presets for `office=property_mangagement` and `office=union` ([#622], thanks [@arch0345])
* Add preset for industrial brewery (`man_made=works` + `product=beer` or `industrial=brewery`)
* Add some additional power generation presets ([#624])
* Add American Handball Court preset ([#628], thanks [@arch0345])
* Add Tree Stump preset ([#630], thanks [@arch0345])
#### Changed Presets
* Add aliases to the Track (`highway=track`) preset ([#470], thanks [@westnordost])
* Add Toilets field as optional field to more POI presets ([#325])
* Add terms to presets: Bed, Clothes, and Wedding Shops ([#618], thanks [@willemarcel])
* Add `community_centre:for` tag as additional tag (`addTags`) to LGBTQ+ Community Center preset ([#625], thanks [@EvanCarroll])
* Add `building` field to School and Sports Center presets ([iD#9341])
* Add "Bridge" as an alias to the `man_made=bridge` preset ([#632])
* Change icon for ATMs ([#626])
* Add Access field to: Park, Nature Reserve, Sports Center and Sports Club presets ([#631])
#### New and Changed Fields
* Rename `cash_in` field to Deposits
* Add a field for the `model` tag (applies to the Street Cabinet, Ticket Validator and Telephone preset) ([#584], thanks [@Lukas458])
* Add `salt`, `sett`, `metal`, `unhewn_cobblestone`, `mud`, `woodchips` as translatable strings to the Surface field ([iD#9305], [#597], thanks [@matkoniecz])
* Add field for the `building:prefabricated` tag ([#600], thanks [@arch0345])
* Add translatable strings to the (Type of) `bicycle_parking` field ([#608], thanks [@matkoniecz])
* Add field for the "two_sided=yes" tag (applies to City Wall, Guard Rail and Kerb presets)
* Add translatable strings for payment types ([#255], thanks [@1ec5])
* Add translatable strings for tunnel types ([#251], thanks [@1ec5])
* Add translatable strings for crops ([#257], thanks [@1ec5])
* Add Population Date and Population Source fields ([#261], thanks [@1ec5])
* Add translatable strings for the `healthcare:speciality` tag ([#392], thanks [@kjonosm])
* Add translatable strings for the Religion field ([#263], thanks [@1ec5])
* Add Bike and Ride field ([#521], thanks [@arch0345])
* Rename field for `departure_board` to Departures/Arrivals Board ([#582])
* Add translatable strings for fields: `fuel`, `entrance` and `substation` ([#467], thanks [@Miroff], [#621])
* Make `recycling:*` field case sensitive
* Add strings for power generation Source and Method fields ([#624])
* Drop default value `yes` from the `dispensing` field ([#627])
* Add field for `post_box:type` ([#804], thanks[@UKChris-osm])
#### Regional Presets and Fields
* Add regional preset for Post Boxes in the UK, adding a field for `royal_cypher` ([#804], thanks[@UKChris-osm])
* Only show `drive_through` by default for Post Boxes which are in the US
#### Bugfixes
* Describe `tracktype=grade1` as paved only ([#583], thanks [@matkoniecz])
* Allow Water Slides to be mapped as points (and disallow them to be areas) ([#612])
* Allow Jersey Barrier to be mapped as a vertex (and disallow it to be a standalone point) ([#614], thanks [@arch0345])
#### Deprecated Tags
* Add ~~`internet_access=wi-fi`~~ and ~~`internet_access=WLAN`~~ as typos of the `internet_access=wlan` tag ([#592], thanks [@Marc-marc-marc])
* Upgrade ~~`natural=water` + `water=reservoir` + `reservoir_type=tailings`~~ and ~~`landuse=reservoir` + `reservoir_type=tailings`~~ to `man_made=tailings_pond` ([#144], thanks [@Marc-marc-marc])
* Replace `generator:method=solar` with `generator:source=solar` ([#620], thanks [@Marc-marc-marc])
#### Documentation and Other Changes
* Mention more "related projects" in readme

[#144]: https://github.com/openstreetmap/id-tagging-schema/pull/144
[#164]: https://github.com/openstreetmap/id-tagging-schema/pull/164
[#251]: https://github.com/openstreetmap/id-tagging-schema/pull/251
[#255]: https://github.com/openstreetmap/id-tagging-schema/pull/255
[#257]: https://github.com/openstreetmap/id-tagging-schema/pull/257
[#261]: https://github.com/openstreetmap/id-tagging-schema/pull/261
[#263]: https://github.com/openstreetmap/id-tagging-schema/pull/263
[#325]: https://github.com/openstreetmap/id-tagging-schema/pull/325
[#392]: https://github.com/openstreetmap/id-tagging-schema/pull/392
[#463]: https://github.com/openstreetmap/id-tagging-schema/pull/463
[#467]: https://github.com/openstreetmap/id-tagging-schema/pull/467
[#470]: https://github.com/openstreetmap/id-tagging-schema/pull/470
[#521]: https://github.com/openstreetmap/id-tagging-schema/pull/521
[#582]: https://github.com/openstreetmap/id-tagging-schema/pull/582
[#583]: https://github.com/openstreetmap/id-tagging-schema/pull/583
[#584]: https://github.com/openstreetmap/id-tagging-schema/pull/584
[#592]: https://github.com/openstreetmap/id-tagging-schema/pull/592
[#593]: https://github.com/openstreetmap/id-tagging-schema/pull/593
[#595]: https://github.com/openstreetmap/id-tagging-schema/pull/595
[#597]: https://github.com/openstreetmap/id-tagging-schema/pull/597
[#598]: https://github.com/openstreetmap/id-tagging-schema/pull/598
[#600]: https://github.com/openstreetmap/id-tagging-schema/pull/600
[#603]: https://github.com/openstreetmap/id-tagging-schema/pull/603
[#608]: https://github.com/openstreetmap/id-tagging-schema/pull/608
[#612]: https://github.com/openstreetmap/id-tagging-schema/issues/612
[#613]: https://github.com/openstreetmap/id-tagging-schema/pull/613
[#614]: https://github.com/openstreetmap/id-tagging-schema/pull/614
[#618]: https://github.com/openstreetmap/id-tagging-schema/pull/618
[#620]: https://github.com/openstreetmap/id-tagging-schema/pull/620
[#621]: https://github.com/openstreetmap/id-tagging-schema/issues/621
[#622]: https://github.com/openstreetmap/id-tagging-schema/pull/622
[#624]: https://github.com/openstreetmap/id-tagging-schema/pull/624
[#625]: https://github.com/openstreetmap/id-tagging-schema/pull/625
[#626]: https://github.com/openstreetmap/id-tagging-schema/issues/626
[#627]: https://github.com/openstreetmap/id-tagging-schema/issues/627
[#628]: https://github.com/openstreetmap/id-tagging-schema/pull/628
[#630]: https://github.com/openstreetmap/id-tagging-schema/pull/630
[#631]: https://github.com/openstreetmap/id-tagging-schema/pull/631
[#632]: https://github.com/openstreetmap/id-tagging-schema/issues/632
[#804]: https://github.com/openstreetmap/id-tagging-schema/pull/804
[iD#9305]: https://github.com/openstreetmap/iD/issues/9305
[iD#9341]: https://github.com/openstreetmap/iD/issues/9341
[@EvanCarroll]: https://github.com/EvanCarroll
[@Miroff]: https://github.com/Miroff
[@kolgza]: https://github.com/kolgza
[@Morion-Self]: https://github.com/Morion-Self
[@Marc-marc-marc]: https://github.com/Marc-marc-marc
[@willemarcel]: https://github.com/willemarcel


# schema-builder 5.1.1
##### 2022-Sep-29

* Fix a bug which caused a crash when fetching translations


# schema-builder 5.1.0
##### 2022-Sep-29

* :warning: make `placeholder` property of fields referenceable like labels/terms/etc.


# schema-builder 5.0.0
##### 2022-Sep-29

* :warning: add new `colour` field type ([#26])
* :warning: add functionality to reference labels/strings from other fields/presets by using the referenced preset/field name in brackets, similar to how the fields/moreFields can be referenced between presets ([#42])
* drop undocumented and unused `icon` property for fields ([#30])
* refactor js code to be an ESM module ([#42])
* improve documentation about usage of aliases and terms ([#57])

[#26]: https://github.com/ideditor/schema-builder/issues/26
[#30]: https://github.com/ideditor/schema-builder/issues/30
[#42]: https://github.com/ideditor/schema-builder/issues/42
[#57]: https://github.com/ideditor/schema-builder/pull/57


# 3.5.1

* Update distribution files and translations from Transifex.


# 3.5.0

#### New Presets
* Add a preset for Barbeque Restaurants ([#535], thanks [@arch0345])
* Add Horse Race Course preset ([#537], thanks [@arch0345])
* Add presets for building=allotment_house and building=outhouse ([#528], thanks [@matkoniecz])
* Add presets for more playground features: Play Activity Panel, Hanging Roundabout, Play Bridge, Play Climbing Wall, Funnel Ball Funnel, Painted Playground Map, Play Sledding Hill, Play Splash Pad, Teen Shelter, Tetherball Pole, Trampoline, Play Tunnel, Gaga Pit, Funnel Ball Court ([#543], thanks [@arch0345])
* Add (hidden) preset for unspecified Barriers (`barrier=yes`) ([#531])
* Add (hidden) presets for unspecified Healthcare (`healthcare=yes`) and unspecified Traffic Calming (`traffic_calming=yes`) features ([#547])
* Add (hidden) preset for unspecified Man Made Feature (`man_made=yes`)
* Add preset for Mini Speed Bumps (`traffic_calming=mini_bumps`) ([#549])
* Add preset for Driver Training Grounds (`amenity=driver_training`) ([#499], thanks [@SteveLz])
* Add preset for Runaway Truck Ramp (`highway=escape`) ([#580], thanks [@arch0345])
#### Changed Presets
* Add more fields to the Wilderness Hut preset ([#501], thanks [@k-yle])
* Improve icons of some presets (Toll Booth, Rest Area, Cycling Track, Horse Racetrack, Observation Tower, Hot Spring, Nursery/Childcare) ([#535],[#579], thanks [@arch0345])
* Don't suggest to add `natural=sand` for bunkers in golf courses ([#534])
* Add field for the value of the `tee` tag to the Tee preset ([#546], thanks [@arch0345])
* Make `building` field always visible in Gas Station preset ([#559], thanks [@arch0345])
* Add aliases and terms for many Shop presets ([#475], thanks [@westnordost])
* Add Gender field on Hairdresser preset ([#575], thanks [@nlehuby])
* Show Activity field by default in Guidepost and Map preset ([#571])
#### Regional Presets and Fields
* Add field for the `ref:FR:SIRET` tag for the "SIRET" number of businesses in France ([#576], thanks [@nlehuby])
#### New and Changed Fields
* Add field for the value of the `building:part` tag to the Building Part preset ([#527], thanks [@arch0345])
* Add a field for Truck Speed Limit (`maxspeed:hgv` tag) ([#520], thanks [@arch0345])
* Add value `separate` to the Bike Lanes field ([#540], thanks [@SafetyIng])
* Add fields for the `subject` and `subject:wikidata` tags ([#543], thanks [@arch0345])
* Add field for the `turning_circle` tag to map the Shape of a Turning Circle ([#562], thanks [@arch0345])
* Split `building_area` field: one with default value `"yes"` and one with no default, and apply it accordingly to different presets (default `yes` is only used for presets where the vast majority of features have the `building` tag set)
* Add field for Classes of Driver’s License (`license_classes`) ([#499], thanks [@SteveLz])
#### Bugfixes
* Fix missing primary `emergency` tag in `addTags` of Lifeboat Station preset ([#551], thanks [@k-yle])
* Disable TagInfo-suggestions of parking:orientation ([#554])
* Don't add `landuse=industrial` to hydro power plants by default ([#557], thanks [@Hiausirg])
* Don't consider `craft=optician` as deprecated anymore (it is documented and approved)
* Fix typo "ski" instead of "Ski" in Activity field ([#560], thanks [@Hufkratzer])
* Replace `sector:name` tag/field with regular `name` field in Cemetery Section preset ([#561], thanks [@arch0345])
* Allow Barbecue/Grill preset to be used on areas ([#567], thanks [@elcaptain])
* Allow Truck Scale (`amenity=weighbridge`) also on lines ([#573])
#### Deprecated Tags
* Replace ~~`parking:orientation=orthogonal`~~ with `=perpendicular` ([#553])
* Drop some deprecation rules which today have only very few (<10) occurrences
* Don't suggest to blindly remove ambiguous oneway tags (`oneway=no;yes` or `oneway=unknown`)
#### Documentation and Other Changes
* Add Github issue templates ([#542])
* Add a Github workflow to automatically run `npm run build`
* Add an automated check which looks for non-json files in the `data/` directory

[#475]: https://github.com/openstreetmap/id-tagging-schema/pull/475
[#499]: https://github.com/openstreetmap/id-tagging-schema/pull/499
[#501]: https://github.com/openstreetmap/id-tagging-schema/pull/501
[#520]: https://github.com/openstreetmap/id-tagging-schema/pull/520
[#527]: https://github.com/openstreetmap/id-tagging-schema/pull/527
[#528]: https://github.com/openstreetmap/id-tagging-schema/pull/528
[#531]: https://github.com/openstreetmap/id-tagging-schema/issues/531
[#534]: https://github.com/openstreetmap/id-tagging-schema/issues/534
[#535]: https://github.com/openstreetmap/id-tagging-schema/pull/535
[#537]: https://github.com/openstreetmap/id-tagging-schema/pull/537
[#540]: https://github.com/openstreetmap/id-tagging-schema/pull/540
[#542]: https://github.com/openstreetmap/id-tagging-schema/pull/542
[#543]: https://github.com/openstreetmap/id-tagging-schema/pull/543
[#546]: https://github.com/openstreetmap/id-tagging-schema/pull/546
[#547]: https://github.com/openstreetmap/id-tagging-schema/issues/547
[#549]: https://github.com/openstreetmap/id-tagging-schema/issues/549
[#551]: https://github.com/openstreetmap/id-tagging-schema/pull/551
[#553]: https://github.com/openstreetmap/id-tagging-schema/issues/553
[#554]: https://github.com/openstreetmap/id-tagging-schema/pull/554
[#557]: https://github.com/openstreetmap/id-tagging-schema/pull/557
[#559]: https://github.com/openstreetmap/id-tagging-schema/pull/559
[#560]: https://github.com/openstreetmap/id-tagging-schema/pull/560
[#561]: https://github.com/openstreetmap/id-tagging-schema/pull/561
[#562]: https://github.com/openstreetmap/id-tagging-schema/pull/562
[#567]: https://github.com/openstreetmap/id-tagging-schema/pull/567
[#571]: https://github.com/openstreetmap/id-tagging-schema/issues/571
[#573]: https://github.com/openstreetmap/id-tagging-schema/issues/573
[#575]: https://github.com/openstreetmap/id-tagging-schema/pull/575
[#576]: https://github.com/openstreetmap/id-tagging-schema/pull/576
[#579]: https://github.com/openstreetmap/id-tagging-schema/pull/579
[#580]: https://github.com/openstreetmap/id-tagging-schema/pull/580
[@elcaptain]: https://github.com/elcaptain
[@Hiausirg]: https://github.com/Hiausirg
[@Hufkratzer]: https://github.com/Hufkratzer
[@nlehuby]: https://github.com/nlehuby
[@SafetyIng]: https://github.com/SafetyIng
[@SteveLz]: https://github.com/SteveLz

# 3.4.2

#### Bugfixes
* Replace unavailable icon for new `moped_link` preset with an alternative.


# schema-builder 4.0.8
##### 2022-Jun-17

* Taginfo metadata output: Include short description about deprecated tags


# 3.4.0

#### :mega: Release Highlights
* Rename `highway=track` preset to "Track / Land-Access Road" ([#288])
* Allow the website tag to be used on any feature ([#503])

Thanks to all contributors: [@westnordost], [@arch0345], [@matkoniecz], [@flacombe], [@Kazing], [@kjonosm], [@k-yle], [@Binnette], all translators and everyone else who suggested improvements!

#### New Presets
* Add presets for Workwear Store and Suits Store ([#478])
* Add Yurt preset ([#489])
* Add Informal Foot Path preset ([#493])
* Create preset for `route=railway` ([#483])
* Add preset for `sport=table_football` ([#485])
* Add Radar Speed Sign preset ([#442])
* Add preset for `highway=emergency_access_point` ([#504])
* Add more barrier presets ([#506])
* Add presets for bike tube and pizza vending machines ([#516])
* Add preset for `cemetery=sector` ([#517])
* Add Grave preset ([#522])
* Add hidden preset for `building=manufacture` ([#524])
#### Regional Presets
* add support for moped links in the NL ([#484])
#### Changed Presets
* Make all entrance `fields` available in the Main Entrance preset ([#491])
* Add oneway field to Tram Track preset
* Add additional terms to Service Area preset ([#495])
* Make the `multipolygon` relation type searchable ([#481])
* Add Wheelchair field to Emergency Exits
* Add `lane_markings` field to some road presets ([#479])
* Drop `description` field from Valley and Cape presets
* Add `ref` field to Milestone preset ([#474])
* Rename `tourism=alpine_hut` preset to "Mountain Lodge" ([#480])
* Improve terms of crossing and traffic calming presets/fields ([#508])
* Remove Crop field from Farmyard preset and add terms ([#513])
* Update power presets following transformer tagging extension ([#447])
#### New and Changed Fields
* Increment camera:direction by 5 degrees at a time ([#482])
* Made `target` and `country` fields case sensitive ([#490])
* Add a field for `sport=table_football` to the Pub, Bar and Restaurant presets ([#485])
* Add `maxwidth` as optional field to some road presets and the Ferry Route preset ([#518])
#### Bugfixes
* Fix broken Carpet Hanger preset ([#486])
* Fix spelling of not title cased aliases
* Avoid converting Destination field to snake case ([#515])
* Fix wrong tag used in Emergency Water Tank preset (replace wrong tag ~~landuse=reservoire~~ with `man_made=storage_tank`) ([#525])
#### Deprecated Tags
* Drop deprecation rule for `fenced=yes` tag ([#514])
* Add deprecation and new tag for (naval) military bases ([#510])
* Fix replacements of deprecated golf tags
* Replace ~~`shop=general_store`~~ with `shop=general` ([#476])
* Replace ~~`shop=office_supplies`~~ with `shop=stationery` ([#477])
* Drop preset for deprecated `waterway=riverbank` tag
#### Documentation and Other Changes
* Clean up unnecessary uses of the `wikimedia_commons` field (which is a universal field)
* Clean up unnecessary uses of the `name` field (which is a universal field)
* Clean up unnecessary uses of the `start_date` field (which is a universal field)
* Make `roof:colour` field to work with iD's color picker widget ([#500])

[#288]: https://github.com/openstreetmap/id-tagging-schema/pull/288
[#442]: https://github.com/openstreetmap/id-tagging-schema/pull/442
[#447]: https://github.com/openstreetmap/id-tagging-schema/pull/447
[#474]: https://github.com/openstreetmap/id-tagging-schema/issues/474
[#476]: https://github.com/openstreetmap/id-tagging-schema/pull/476
[#477]: https://github.com/openstreetmap/id-tagging-schema/pull/477
[#478]: https://github.com/openstreetmap/id-tagging-schema/pull/478
[#479]: https://github.com/openstreetmap/id-tagging-schema/pull/479
[#480]: https://github.com/openstreetmap/id-tagging-schema/issues/480
[#481]: https://github.com/openstreetmap/id-tagging-schema/pull/481
[#482]: https://github.com/openstreetmap/id-tagging-schema/pull/482
[#483]: https://github.com/openstreetmap/id-tagging-schema/pull/483
[#484]: https://github.com/openstreetmap/id-tagging-schema/issues/484
[#485]: https://github.com/openstreetmap/id-tagging-schema/pull/485
[#486]: https://github.com/openstreetmap/id-tagging-schema/pull/486
[#489]: https://github.com/openstreetmap/id-tagging-schema/pull/489
[#490]: https://github.com/openstreetmap/id-tagging-schema/pull/490
[#491]: https://github.com/openstreetmap/id-tagging-schema/pull/491
[#493]: https://github.com/openstreetmap/id-tagging-schema/pull/493
[#495]: https://github.com/openstreetmap/id-tagging-schema/pull/495
[#500]: https://github.com/openstreetmap/id-tagging-schema/pull/500
[#503]: https://github.com/openstreetmap/id-tagging-schema/pull/503
[#504]: https://github.com/openstreetmap/id-tagging-schema/pull/504
[#506]: https://github.com/openstreetmap/id-tagging-schema/pull/506
[#508]: https://github.com/openstreetmap/id-tagging-schema/pull/508
[#510]: https://github.com/openstreetmap/id-tagging-schema/issues/510
[#513]: https://github.com/openstreetmap/id-tagging-schema/pull/513
[#514]: https://github.com/openstreetmap/id-tagging-schema/issues/514
[#515]: https://github.com/openstreetmap/id-tagging-schema/pull/515
[#516]: https://github.com/openstreetmap/id-tagging-schema/pull/516
[#517]: https://github.com/openstreetmap/id-tagging-schema/pull/517
[#518]: https://github.com/openstreetmap/id-tagging-schema/issues/518
[#522]: https://github.com/openstreetmap/id-tagging-schema/pull/522
[#524]: https://github.com/openstreetmap/id-tagging-schema/pull/524
[#525]: https://github.com/openstreetmap/id-tagging-schema/issues/525
[@flacombe]: https://github.com/flacombe
[@Kazing]: https://github.com/Kazing


# 3.3.0

#### :mega: Release Highlights
* Phase out `opening_hours:covid19` field by only making it an optional field ([#401])
* Fix handling of `highway=construction` objects ([#443], [#416])
* Add `access=customers` value to access field ([#326])
* Add a (hidden) preset for `crossing=uncontrolled` ([#390])

Thanks to all contributors: [@matkoniecz], [@Binnette], [@danieldegroot2], [@arch0345], [@k-yle], [@Zverik], [@zymurgic], [@1ec5], [@tordans], [@westnordost], [@rkost], [@Aniket], all translators and everyone else who suggested improvements!

#### New Presets
* Add Futsal Court preset ([#367])
* Add Archery Range preset ([#369])
* Add more Disc Golf features ([#372])
* Add Four Square Court preset ([#385])
* Add presets for unspecified Shops and Offices ([#399])
* Add Lighting Mast preset ([#407])
* Add Cart Corral preset ([#414])
* Add Tetherball Court preset ([#441])
* Add Padel Court preset ([#445])
* Add Hopscotch preset ([#451])
* Add preset for Carpet Hangers ([#452])

#### Changed Presets
* Add presets for pedestrian crossings with traffic signals for lines ([#368], thanks [@Dimitar5555])
* Consolidate _raised_ crossing presets into a field
* Update icon for Swamp preset ([#371])
* Add 'pet' as search term for Excrement Bag Dispenser preset ([#370])
* Add address & operator fields to industrial presets ([#383])
* Add ref & website fields to monitoring station ([#380])
* Add rail as a term for Train Track ([#381])
* Use `water=reservoir` instead of `landuse` tag for emergency water reservoirs
* Add search terms to Recycling preset ([#400])
* Add `name` field to Beach preset ([#417])
* Add `position` field to Fire Hydrant preset ([#418])
* Garage(s): Only keep capacity as field ([#423])
* Add `ref` field to Wastewater Treatment Plant preset ([#425])
* Add `ref` field to Atm, Payment Terminal, and Vending Machine presets ([#428])
* Update icon of Lighting Mast preset ([#439])
* Add search terms for Spring Rocker preset ([#446])
* Add `support` field to Street Lamp preset ([#448])
* Update icon of Bicycle Parking preset
* Improve naming of horse facilities ([#413])
* Add bike services field to Sports and Outdoor Shops presets as an optional field ([#464])
* Add ref field to Subway Entrance preset ([#465])
* Update allowed geometry types of some playground equipment presets ([#466])

#### New and Changed Fields
* Add field for `seamark:rescue_station:category` tag to Lifeboat Station preset ([#382])
* Add `trolley:deposit` field ([#414])
* Add (new) `lifeguard` and `supervised` fields to Beach preset
* Add fields for `crossing=traffic_signals` presets ([#453], [#456])
* Add more fields to Tree preset ([#455])
* Add `flashing_lights` field to pedestrian crossing presets ([#449])
* Add values to `beauty` field ([#427])
* Use emoji and unicode symbols for `mtb:scale:imba` values ([#462])

#### Bugfixes
* Don't snake-casing values of the network field ([#375])
* allow `maxspeed:advisory` field everywhere ([#389]
* Fix code of Ticket Validator preset ([#391])
* Fix tag for birthing centers ([#398])
* Fix name and tags of `highway=construction` preset ([#443], [#416])
* Avoid snake_case on `not:name` ([#424])
* Disallow Runway preset on areas
* Allow Hot Springs to be mapped as areas ([#436])
* Allow Parcel Lockers to be mapped as areas ([#458])
* Change Golf Cartpath preset to use `highway=path` by default ([#327])

#### Deprecated Tags
* ~~`building:roof:shape`~~ :arrow_right: `roof:shape` ([#337])
* ~~`healthcare=birthing_center`~~ :arrow_right: `healthcare=birthing_centre` ([#398])

#### Documentation and Other Changes
* Add code formatting check and workflow
* Update and use some new temaki icons
* Fix documentation link for `office=coworking` preset ([#403])
* Add json schema configuration ([#432])

[#326]: https://github.com/openstreetmap/id-tagging-schema/pull/326
[#327]: https://github.com/openstreetmap/id-tagging-schema/pull/327
[#337]: https://github.com/openstreetmap/id-tagging-schema/pull/337
[#367]: https://github.com/openstreetmap/id-tagging-schema/pull/367
[#368]: https://github.com/openstreetmap/id-tagging-schema/pull/368
[#369]: https://github.com/openstreetmap/id-tagging-schema/pull/369
[#370]: https://github.com/openstreetmap/id-tagging-schema/pull/370
[#371]: https://github.com/openstreetmap/id-tagging-schema/pull/371
[#372]: https://github.com/openstreetmap/id-tagging-schema/pull/372
[#375]: https://github.com/openstreetmap/id-tagging-schema/pull/375
[#380]: https://github.com/openstreetmap/id-tagging-schema/pull/380
[#381]: https://github.com/openstreetmap/id-tagging-schema/pull/381
[#382]: https://github.com/openstreetmap/id-tagging-schema/pull/382
[#383]: https://github.com/openstreetmap/id-tagging-schema/pull/383
[#385]: https://github.com/openstreetmap/id-tagging-schema/pull/385
[#389]: https://github.com/openstreetmap/id-tagging-schema/issues/389
[#390]: https://github.com/openstreetmap/id-tagging-schema/issues/390
[#391]: https://github.com/openstreetmap/id-tagging-schema/pull/391
[#398]: https://github.com/openstreetmap/id-tagging-schema/issues/398
[#399]: https://github.com/openstreetmap/id-tagging-schema/issues/399
[#400]: https://github.com/openstreetmap/id-tagging-schema/pull/400
[#401]: https://github.com/openstreetmap/id-tagging-schema/issues/401
[#403]: https://github.com/openstreetmap/id-tagging-schema/issues/403
[#407]: https://github.com/openstreetmap/id-tagging-schema/pull/407
[#413]: https://github.com/openstreetmap/id-tagging-schema/issues/413
[#414]: https://github.com/openstreetmap/id-tagging-schema/pull/414
[#416]: https://github.com/openstreetmap/id-tagging-schema/pull/416
[#417]: https://github.com/openstreetmap/id-tagging-schema/pull/417
[#418]: https://github.com/openstreetmap/id-tagging-schema/pull/418
[#423]: https://github.com/openstreetmap/id-tagging-schema/pull/423
[#424]: https://github.com/openstreetmap/id-tagging-schema/pull/424
[#425]: https://github.com/openstreetmap/id-tagging-schema/pull/425
[#427]: https://github.com/openstreetmap/id-tagging-schema/pull/427
[#428]: https://github.com/openstreetmap/id-tagging-schema/pull/428
[#432]: https://github.com/openstreetmap/id-tagging-schema/pull/432
[#436]: https://github.com/openstreetmap/id-tagging-schema/issues/436
[#438]: https://github.com/openstreetmap/id-tagging-schema/pull/438
[#439]: https://github.com/openstreetmap/id-tagging-schema/pull/439
[#441]: https://github.com/openstreetmap/id-tagging-schema/pull/441
[#443]: https://github.com/openstreetmap/id-tagging-schema/issues/443
[#445]: https://github.com/openstreetmap/id-tagging-schema/pull/445
[#446]: https://github.com/openstreetmap/id-tagging-schema/pull/446
[#448]: https://github.com/openstreetmap/id-tagging-schema/pull/448
[#449]: https://github.com/openstreetmap/id-tagging-schema/pull/449
[#451]: https://github.com/openstreetmap/id-tagging-schema/pull/451
[#452]: https://github.com/openstreetmap/id-tagging-schema/pull/452
[#453]: https://github.com/openstreetmap/id-tagging-schema/pull/453
[#455]: https://github.com/openstreetmap/id-tagging-schema/pull/455
[#456]: https://github.com/openstreetmap/id-tagging-schema/pull/456
[#458]: https://github.com/openstreetmap/id-tagging-schema/pull/458
[#462]: https://github.com/openstreetmap/id-tagging-schema/pull/462
[#464]: https://github.com/openstreetmap/id-tagging-schema/issues/464
[#465]: https://github.com/openstreetmap/id-tagging-schema/issues/465
[#466]: https://github.com/openstreetmap/id-tagging-schema/issues/466
[@quotquot]: https://github.com/quotquot
[@Dimitar5555]: https://github.com/Dimitar5555
[@Binnette]: https://github.com/Binnette
[@danieldegroot2]: https://github.com/danieldegroot2
[@arch0345]: https://github.com/arch0345
[@Zverik]: https://github.com/Zverik
[@zymurgic]: https://github.com/zymurgic
[@rkost]: https://github.com/rkost
[@HandyHat]: https://github.com/HandyHat
[@Aniket]: https://github.com/Aniket


# schema-builder 4.0.7
##### 2022-Jan-28

* Fix fetching of translations after upgrading `js-yaml` library to v4


# 3.2.2

#### Bugfixes

* Fix `maxspeed` field not showing up in the US and Canada ([#388])

[#388]: https://github.com/openstreetmap/id-tagging-schema/issues/388


# 3.2.1

#### Bugfixes

* Patch a bug which caused pickup/dropoff parcel lockers to incorrectly get a `parcel_pickup=no` tag when upgrading from the old tagging schema ([#364], thanks [@riQQ])

[#364]: https://github.com/openstreetmap/id-tagging-schema/issues/364

[@riQQ]: https://github.com/riQQ


# 3.2.0

#### :mega: Release Highlights
* Add preset for `crossing=traffic_signals` ([#192])
* Add value `compacted` to `surface` field ([#242])
* Add `unknown` as a possible value for `access` fields ([#195], [#196], [#316])
* Update golf presets to match current recommendations on the OSM wiki ([#203])
* Add new tag for parcel lockers: `amenity=parcel_locker` ([#339])

Thanks to all contributors: [@1ec5], [@andrewharvey], [@bagage], [@Bertware], [@bhousel], [@dieterdreist], [@fdr], [@FloEdelmann], [@jdhoek], [@jonsger], [@k-yle], [@kjonosm], [@Lukas458], [@matkoniecz], [@mbrzakovic], [@natfoot], [@nchristensen], [@Nekzuris], [@Pengor], [@peternewman], [@rene78], [@rivermont], [@TheAdventurer64], [@tordans], [@ttomasz], [@westnordost], all translators and everyone else who suggested improvements!

#### New and Changed Presets, New and Changed Fields

* Add `payment:*` as an optional field to `amenity=restaurant` ([#115])
* Add `name` and `voltage` fields to `power=substation` preset ([#187])
* Add `drinking_water` as optional field to `tourism=camp_site` preset ([#191])
* Add presets for various shooting sport facilities ([#240])
* Allow `natural=spring` to be mapped as areas ([#282])
* Add additional fields to `man_made=survey_point` preset ([#271])
* Allow some point features to be mapped as vertex nodes on lines (`man_made=adit`, `man_made=mast`, `man_made=tower`, `man_made=lighthouse`, `man_made=petroleum_well`, `advertising=board`) ([#154], [#270], [#315])
* Add commonly used values for `cuisine` field ([#252], [#296])
* Simplify names of turn restriction presets ([#262])
* Make `population` a numeric field ([#260])
* Add `highchair` field to restaurants and cafes ([#280])
* Add preset for physical compass roses (`man_made=compass_rose`) ([#250])
* Add optional `branch` field to presets with have a `brand` field (such as banks) ([#249])
* Add preset for `man_made=video_wall` ([#230])
* Add `locked` field to barrier presets ([#199])
* Add `crossing:bell` and `crossing:light` fields to railway-road crossing preset ([#194])
* Add `opening_date` and `check_date` fields to the `building=construction` preset ([#171])
* Add a preset for `amenity=ticket_validator` ([#166])
* Add `capacity` field to "camp site" presets ([#107])
* Add preset for `community_centre=youth_centre` ([#83], [#297])
* Add preset for `parking=street_side` ([#73])
* Add `building` field to climbing gyms ([#319])
* Add `layer=1` to `building=roof` features by default ([#227])
* Add preset for `healthcare:speciality=gynaecology` ([#309])
* Add preset for `police=checkpoint` ([#304])
* Add `species:wikidata` field to plant presets ([#320])
* Add `capacity` field for school and similar presets ([#136])
* Allow multi-strey parking mapped as points and don't automatically add the `building=parking` tag ([#277])
* Add unit "(Meters)" to label of `ele` field ([#95])
* Add preset for `healthcare=sample_collection` ([#324])
* Add `ref` field to milestone presets ([#110])
* Add `speedway` as a value for the `sports` tag of the `highway=raceway` preset ([#111])
* Drop the `name` field from `area:highway` presets ([#328])
* Show contact information fields by default for touristic accommodation presets
* Add preset for `area:highway=footway` ([#329], [#131])
* Add field to indicate what kind of activity `information=map` and `information=guidepost` features are depicting (e.g. `hiking=yes`) ([#45])
* Indicate that `covered` field can be _assumed to be "no"_ for roads and railways ([#130])
* Allow `amenity=charging_station` to be mapped as an area ([#330])
* Add `direction` field to `barrier=height_restrictor` preset ([#133])
* Add preset for `building=synagogue` ([#141])
* Switch icon of `place=square` preset from a "pedestrian" to a "place marker" ([#167])
* Tweak fields shown for the `amenity=telephone` preset ([#208])
* Make `name` field optional for rivers and stream areas ([#247])
* Drop `building` field from certain horse riding presets ([#273])
* More details for water tank presets ([#344])
* More detailed wetland presets ([#281], [#113])
* Add preset for pickleball courts ([#286])
* Specify values for `embassy` field ([#343])
* Add `layby` as a value for parking areas ([#287])
* Add preset for `emergency=assemply_point` ([#292])
* Make it easier to find the `noexit=yes` preset ([#298])
* Use simpler language for parking orientation descriptions ([#299])
* Add preset for `landuse=education` ([#311])
* Add `direction` as an optional field to the `amenity=bench` preset ([#342])
* Add preset for `landuse=salt_pond` ([#258])
* Add `smoothness` field for cycleway and similar presets ([#346])
* Add values for the `castle_type` field ([#350])
* Add labels for `recycling:` subtags ([#349])
* Add `bin` field to `vending=excrement_bags` preset ([#355])
* Add field for `usage` tag of canals ([#348])
* Hide `man_made=couryard` preset ([#354])
* Add optional `wikimedia_commons` field to `emergency=defibrillator` preset ([#359])
* Add `flag:name` and `flag:wikidata` fields to `man_made=flagpole` preset ([#218])

#### Bugfixes

* Parking spaces don't suggest adding `capacity=1` ([#278])
* Avoid lowercasing values of `cycle_network` and `traffic_sign` fields ([#212])
* Don't suggest to add `highway=service` to all slipways ([#2])
* Don't add `building=yes` to `amenity=social_facility` features ([#159])
* Make `man_made=manhole` the primary tag of the manhole preset, fixes adding an unnecessary `manhole=yes` when creating such features ([#162])
* Don't add or suggest to add `landuse=grass` tags to golf features like fairways, greens, etc. ([#203])
* Fix dead reference links for `gnis:feature_id` field ([#272])
* Don't add `landuse=military` to `military=barracks` anymore ([#158])

#### Regional Presets

* Add `cai_scale` as an optional field for hiking relation routes in Italy ([#360])
* Add cardinal `direction` field to road, bike and train route relations in the US, Canada and New Zealand ([#214])
* Add `expressway` field to trunk and primary road presets in the US ([#216])
* Show `maxspeed:advisory` instead of `maxspeed` on freeway ramps in the US ([#217])

#### Deprecated Tags

* Add ~~`converted_by`~~ to list of discarable tags ([#116])
* ~~`landuse=churchyard`~~ :arrow_right: `landuse=religious` ([#4])
* ~~`information=citymap`~~, ~~`information=hikingmap`~~, ~~`information=bicyclemap`~~ :arrow_right: `information=map` + `map_type=*` ([#45])
* ~~`information=nature`~~, ~~`information=history`~~, ~~`information=wild_life`, ~~`information=wildlife`~~ :arrow_right: `information=board` + `board_type=*` ([#45])
* ~~`amenity=vending_machine` + `vending=parcel_pickup`/`parcel_mail_in`~~ :arrow_right: `amenity=parcel_locker`, `parcel_pickup=*`/`parcel_mail_in=*` ([#339])
* ~~`landuse=school`~~ :arrow_right: `landuse=education` ([#311])

#### Documentation and Other Changes

* Update taginfo information ([#238])
* Add section about how translations work ([#55], [#200], [#245])
* Add _OSM Notes_ to the list of suggested (changeset) `source` values ([#188])
* Regional fields and presets are marked with a suffix in the file name (e.g. `expressway-US.json`)
* Add automated spell checks ([#80])

[#2]: https://github.com/openstreetmap/id-tagging-schema/issues/2
[#4]: https://github.com/openstreetmap/id-tagging-schema/issues/4
[#45]: https://github.com/openstreetmap/id-tagging-schema/issues/45
[#55]: https://github.com/openstreetmap/id-tagging-schema/issues/55
[#73]: https://github.com/openstreetmap/id-tagging-schema/pull/73
[#80]: https://github.com/openstreetmap/id-tagging-schema/pull/80
[#83]: https://github.com/openstreetmap/id-tagging-schema/pull/83
[#95]: https://github.com/openstreetmap/id-tagging-schema/issues/95
[#107]: https://github.com/openstreetmap/id-tagging-schema/pull/107
[#110]: https://github.com/openstreetmap/id-tagging-schema/issues/110
[#111]: https://github.com/openstreetmap/id-tagging-schema/issues/111
[#113]: https://github.com/openstreetmap/id-tagging-schema/pull/113
[#115]: https://github.com/openstreetmap/id-tagging-schema/pull/115
[#116]: https://github.com/openstreetmap/id-tagging-schema/pull/116
[#130]: https://github.com/openstreetmap/id-tagging-schema/issues/130
[#131]: https://github.com/openstreetmap/id-tagging-schema/issues/131
[#133]: https://github.com/openstreetmap/id-tagging-schema/issues/133
[#136]: https://github.com/openstreetmap/id-tagging-schema/pull/136
[#141]: https://github.com/openstreetmap/id-tagging-schema/issues/141
[#154]: https://github.com/openstreetmap/id-tagging-schema/pull/154
[#158]: https://github.com/openstreetmap/id-tagging-schema/issues/158
[#159]: https://github.com/openstreetmap/id-tagging-schema/issues/159
[#162]: https://github.com/openstreetmap/id-tagging-schema/issues/162
[#166]: https://github.com/openstreetmap/id-tagging-schema/pull/166
[#167]: https://github.com/openstreetmap/id-tagging-schema/issues/167
[#171]: https://github.com/openstreetmap/id-tagging-schema/pull/171
[#187]: https://github.com/openstreetmap/id-tagging-schema/pull/187
[#188]: https://github.com/openstreetmap/id-tagging-schema/issues/188
[#191]: https://github.com/openstreetmap/id-tagging-schema/pull/191
[#192]: https://github.com/openstreetmap/id-tagging-schema/pull/192
[#194]: https://github.com/openstreetmap/id-tagging-schema/pull/194
[#195]: https://github.com/openstreetmap/id-tagging-schema/pull/195
[#196]: https://github.com/openstreetmap/id-tagging-schema/pull/196
[#199]: https://github.com/openstreetmap/id-tagging-schema/pull/199
[#200]: https://github.com/openstreetmap/id-tagging-schema/pull/200
[#203]: https://github.com/openstreetmap/id-tagging-schema/issues/203
[#208]: https://github.com/openstreetmap/id-tagging-schema/issues/208
[#212]: https://github.com/openstreetmap/id-tagging-schema/pull/212
[#214]: https://github.com/openstreetmap/id-tagging-schema/pull/214
[#216]: https://github.com/openstreetmap/id-tagging-schema/pull/216
[#217]: https://github.com/openstreetmap/id-tagging-schema/pull/217
[#218]: https://github.com/openstreetmap/id-tagging-schema/pull/218
[#227]: https://github.com/openstreetmap/id-tagging-schema/pull/227
[#230]: https://github.com/openstreetmap/id-tagging-schema/pull/230
[#238]: https://github.com/openstreetmap/id-tagging-schema/pull/238
[#240]: https://github.com/openstreetmap/id-tagging-schema/pull/240
[#242]: https://github.com/openstreetmap/id-tagging-schema/pull/242
[#245]: https://github.com/openstreetmap/id-tagging-schema/pull/245
[#247]: https://github.com/openstreetmap/id-tagging-schema/issues/247
[#249]: https://github.com/openstreetmap/id-tagging-schema/pull/249
[#250]: https://github.com/openstreetmap/id-tagging-schema/pull/250
[#252]: https://github.com/openstreetmap/id-tagging-schema/pull/252
[#258]: https://github.com/openstreetmap/id-tagging-schema/issues/258
[#260]: https://github.com/openstreetmap/id-tagging-schema/pull/260
[#262]: https://github.com/openstreetmap/id-tagging-schema/pull/262
[#270]: https://github.com/openstreetmap/id-tagging-schema/pull/270
[#271]: https://github.com/openstreetmap/id-tagging-schema/pull/271
[#272]: https://github.com/openstreetmap/id-tagging-schema/issues/272
[#273]: https://github.com/openstreetmap/id-tagging-schema/issues/273
[#277]: https://github.com/openstreetmap/id-tagging-schema/issues/277
[#278]: https://github.com/openstreetmap/id-tagging-schema/pull/278
[#280]: https://github.com/openstreetmap/id-tagging-schema/pull/280
[#281]: https://github.com/openstreetmap/id-tagging-schema/issues/281
[#282]: https://github.com/openstreetmap/id-tagging-schema/pull/282
[#286]: https://github.com/openstreetmap/id-tagging-schema/issues/286
[#287]: https://github.com/openstreetmap/id-tagging-schema/issues/287
[#292]: https://github.com/openstreetmap/id-tagging-schema/issues/292
[#296]: https://github.com/openstreetmap/id-tagging-schema/pull/296
[#297]: https://github.com/openstreetmap/id-tagging-schema/pull/297
[#298]: https://github.com/openstreetmap/id-tagging-schema/issues/298
[#299]: https://github.com/openstreetmap/id-tagging-schema/issues/299
[#304]: https://github.com/openstreetmap/id-tagging-schema/pull/304
[#309]: https://github.com/openstreetmap/id-tagging-schema/pull/309
[#311]: https://github.com/openstreetmap/id-tagging-schema/issues/311
[#315]: https://github.com/openstreetmap/id-tagging-schema/pull/315
[#316]: https://github.com/openstreetmap/id-tagging-schema/pull/316
[#319]: https://github.com/openstreetmap/id-tagging-schema/pull/319
[#320]: https://github.com/openstreetmap/id-tagging-schema/pull/320
[#324]: https://github.com/openstreetmap/id-tagging-schema/pull/324
[#328]: https://github.com/openstreetmap/id-tagging-schema/pull/328
[#329]: https://github.com/openstreetmap/id-tagging-schema/pull/329
[#330]: https://github.com/openstreetmap/id-tagging-schema/pull/330
[#339]: https://github.com/openstreetmap/id-tagging-schema/pull/339
[#342]: https://github.com/openstreetmap/id-tagging-schema/pull/342
[#343]: https://github.com/openstreetmap/id-tagging-schema/pull/343
[#344]: https://github.com/openstreetmap/id-tagging-schema/issues/344
[#346]: https://github.com/openstreetmap/id-tagging-schema/pull/346
[#348]: https://github.com/openstreetmap/id-tagging-schema/issues/348
[#349]: https://github.com/openstreetmap/id-tagging-schema/pull/349
[#350]: https://github.com/openstreetmap/id-tagging-schema/pull/350
[#354]: https://github.com/openstreetmap/id-tagging-schema/issues/354
[#355]: https://github.com/openstreetmap/id-tagging-schema/pull/355
[#359]: https://github.com/openstreetmap/id-tagging-schema/issues/359
[#360]: https://github.com/openstreetmap/id-tagging-schema/issues/360

[@1ec5]: https://github.com/1ec5
[@andrewharvey]: https://github.com/andrewharvey
[@bagage]: https://github.com/bagage
[@Bertware]: https://github.com/Bertware
[@bhousel]: https://github.com/bhousel
[@dieterdreist]: https://github.com/dieterdreist
[@fdr]: https://github.com/fdr
[@FloEdelmann]: https://github.com/FloEdelmann
[@jdhoek]: https://github.com/jdhoek
[@jonsger]: https://github.com/jonsger
[@k-yle]: https://github.com/k-yle
[@kjonosm]: https://github.com/kjonosm
[@Lukas458]: https://github.com/Lukas458
[@matkoniecz]: https://github.com/matkoniecz
[@mbrzakovic]: https://github.com/mbrzakovic
[@natfoot]: https://github.com/natfoot
[@nchristensen]: https://github.com/nchristensen
[@Nekzuris]: https://github.com/Nekzuris
[@Pengor]: https://github.com/Pengor
[@peternewman]: https://github.com/peternewman
[@rene78]: https://github.com/rene78
[@rivermont]: https://github.com/rivermont
[@TheAdventurer64]: https://github.com/TheAdventurer64
[@tordans]: https://github.com/tordans
[@ttomasz]: https://github.com/ttomasz


# schema-builder 4.0.6
##### 2022-Jan-18

* Replace the broken `color` dependency with `chalk`
* Use pipe separators instead of newlines for name translation comments
* Filter out preset name from aliases and preset aliases from terms


# 3.1.0

#### :mega: Release Highlights
* Added Preset Aliases. In future these will improve iD search per following [instructions](https://github.com/openstreetmap/iD/issues/6139). Big thanks to [@quincylvania]!
* Huge amount of Translations have arrived for translatable labels (strings - options). Big thanks to the translators!

#### New Presets - big thanks to [@westnordost] and [@quincylvania]
* Add Main Entrance
* Add Oil-Fired Power Plant
* Add Waste Incinerating Plant
* Add Inclined Elevator (close [#75])
* Add Mountain Biking Route (close [#99])
* Add Solar Panel Canopy and Rooftop Solar Panel presets (close [#101])
* Add Via field to route relations (re: [#104])
* Add Indoor Play Center and Indoor Playground preset (close [#98])

[#104]: https://github.com/openstreetmap/id-tagging-schema/issues/104
[#101]: https://github.com/openstreetmap/id-tagging-schema/issues/101
[#99]: https://github.com/openstreetmap/id-tagging-schema/issues/99
[#98]: https://github.com/openstreetmap/id-tagging-schema/issues/98
[#75]: https://github.com/openstreetmap/id-tagging-schema/issues/75

#### Changed Presets
* 'Riding Route' changed to 'Horse Riding Route'

#### New and Changed Fields
* Add aircraft holding position type (close [#100])

[#100]: https://github.com/openstreetmap/id-tagging-schema/issues/100

[@westnordost]: https://github.com/westnordost
[@quincylvania]: https://github.com/quincylvania


# schema-builder 4.0.4
##### 2020-Dec-10

* Don't add incorrect option comments for fields with `keys`


# schema-builder 4.0.3
##### 2020-Dec-10

* Fix issue with generating source_strings.yaml when there are string keys with whitespace


# schema-builder 4.0.2
##### 2020-Dec-10

* Fix issue where only the first character of translated preset names would be saved


# schema-builder 4.0.1
##### 2020-Dec-10

* Use commas instead of pluses to separate tags in the field label Transifex comments


# schema-builder 4.0.0
##### 2020-Dec-10

* :warning: Separate `aliases` with newlines (\n) instead of commas
* :warning: Don't include empty `terms` properties in the English locale
* Make all `terms` lower case
* Remove whitespace between `terms`
* Collapse duplicate `terms`


# schema-builder 3.1.0
##### 2020-Dec-09

* Add `aliases` preset property for listing `name` synonyms ([#3])
* Fix an issue with generating some TagInfo field value descriptions

[#3]: https://github.com/ideditor/schema-builder/issues/3


# ≤ 3.0.0

#### For versions ≤ 3.0.0 please visit the [iD changelog](https://github.com/openstreetmap/iD/blob/develop/CHANGELOG.md) :rocket: Presets sections


# schema-builder 3.0.0
##### 2020-Dec-08

* :warning: Don't include English strings redundantly in built data files that are already in translation files
* :warning: Rename `fetchTranslations` options:
  * `credentials` -> `translCredentials`
  * `organizationId` -> `translOrgId`
  * `projectId` -> `translProjectId`
  * `resourceIds` -> `translResourceIds`
  * `reviewedOnly` -> `translReviewedOnly`
* Accept translation options in the `buildDist` function in order to run `fetchTranslations` at the same time
* Add `autoSuggestions` combo field property to control whether TagInfo dropdown options should be loaded
* Add `customValues` combo field property to specify if freeform text values are allowed
* Add optional `listReusedIcons` diagnostic option to find overused icons


# schema-builder 2.1.0
##### 2020-Nov-30

* Build both minified and non-minified translation files ([#2])
* Discard `terms` preset and field properties with no values

[#2]: https://github.com/ideditor/schema-builder/issues/2


# schema-builder 2.0.0
##### 2020-Nov-25

* :warning: Rename `build` endpoint to `buildDist`
* :warning: Replace `countryCodes` and `notCountryCodes` preset and field properties with `locationSet`
* :warning: Rename `maxspeed` field type to `roadspeed`
* Add `roadheight` field type
* Rename and relocate translations source file from `dist/translations/en.yaml` to `interim/source_strings.yaml`
* Add `buildDev` endpoint for compiling development-only files (e.g. `interim/source_strings.yaml`)
* Add `validate` endpoint for checking data errors without compiling any files
* Add `fetchTranslations` endpoint for downloading translation files from Transifex
* Add `sourceLocale` option for using a data language other than English
* Include unminifed JSON files in the `dist` directory
* Minify the source locale file (e.g. `dist/translations/en.json`) for consistency and space savings
* Make `lib/index.js` the main module file
* Enable code tests, es-lint, Travis CI, and Dependabot
