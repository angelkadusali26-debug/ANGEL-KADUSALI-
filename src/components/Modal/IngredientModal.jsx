import React from 'react'
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

const Ingredient = ({show, handleClose}) => {
  return (
    <div>
        <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
                <Modal.Body>Ctrl + your dreams.</Modal.Body>
                <ModalFooter>
                    <Button variant='secondary'onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleClose}>
                        Save Changes0
                    </Button>
                </ModalFooter>
                </Modal>
    </div>
  )
}

export default Ingredient