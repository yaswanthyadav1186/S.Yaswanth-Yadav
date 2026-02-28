import React from 'react'
import './Table.css'
const Table =()=>
{
    return(
        <>
        <div>
<h1>Difference Between State And Props</h1>
<center>
<table>
    <th>
    <tr>
<th>State</th>
<th>Props</th>
</tr>
</th>
<tr>
    <td>Used to store data inside a component</td>
    <td>Used to pass data from parent to child component</td>
</tr>
<tr>
    <td>State is mutable</td>
    <td>Props are read-only(Immutable)</td>
</tr>
<tr>
    <td>Used for Dynamic And interactive data</td>
    <td>Used for component communication</td>
</tr>
<tr></tr>
</table>
</center>
</div>
</>
    )
}
export default Table