/**
 * An ordered grouping of fields
 */
export interface FieldGroup {
  /**
   * The title of this group in US English
   */
  name: string
  /**
   * The IDs of the fields in this group
   *
   * @minItems 2
   */
  members: string[]
}


export interface FieldGroups {
  [id: string]: FieldGroup
}
declare const json: FieldGroups;
export default json;
