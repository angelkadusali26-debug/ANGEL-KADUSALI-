import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import IngredientTable from "../components/IngredientTable";
import IngredientModal from "../components/IngredientModal";
import axios from "axios";

const Ingredient = () => {
  const [show, setShow] = useState(false);
  const [listOfIngredient, setListOfIngredient] = useState([]);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    axios
      .get("http://localhost:3005/api/Ingredient")
      .then((response) => {
        console.log("Fetched Ingredients:", response.data);
        setListOfIngredient(response.data.data || response.data);
      })
      .catch((error) => {
        console.error("Error fetching ingredients:", error);
      });
  }, []);

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Ingredient</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-1">
        <h1>List of Ingredients</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-1">
            <Button variant="success" onClick={handleShow}>
              Select Ingredient
            </Button>
          </div>
        </Col>
      </Row>

      <IngredientModal show={show} handleClose={handleClose} />
      <IngredientTable data={listOfIngredient || []} />
    </div>
  );
};

export default Ingredient;
