
export interface Theme{
	name: string
	creation: string
	modified: string
	owner: string
	modified_by: string
	docstatus: 0 | 1 | 2
	parent?: string
	parentfield?: string
	parenttype?: string
	idx?: number
	/**	Site Name : Data	*/
	site_name?: string
	/**	Logo : Attach	*/
	logo?: string
	/**	Welcome message : Text	*/
	welcome_message?: string
	/**	Background Image : Attach	*/
	backgroung_image?: string
}