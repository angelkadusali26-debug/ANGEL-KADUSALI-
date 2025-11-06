import React from 'react'
import Table from "react-bootstrap/Table";

const IngredientTable = () => {
  return (
    //Table from react-bootstrap website
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Recipe Name</th>
          <th>Ingredients</th>
          <th>Steps</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Mark</td>
          <td>Otto</td>
          <td>@mdo</td>
        </tr>
      </tbody>
    </Table>
  )
}

export default IngredientTable