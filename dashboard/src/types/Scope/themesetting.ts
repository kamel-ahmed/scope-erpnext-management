
export interface themesetting{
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
	/**	Image group : Check	*/
	image_group?: 0 | 1
	/**	single bg : Attach Image	*/
	single_bg?: string
	/**	Is single bg : Check	*/
	is_single_bg?: 0 | 1
}