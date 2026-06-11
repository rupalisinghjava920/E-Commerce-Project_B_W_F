import { Modal, ModalBody, Button } from 'reactstrap';
import { useNavigate } from 'react-router-dom';

function OrderSuccess({ isOpen, toggle }) {
  const navigate = useNavigate();

  const handleOkClick = () => {
    toggle();
    navigate('/');
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle} centered>
      <ModalBody className="text-center p-4">

        {/* Success Icon */}
        <div style={{
          fontSize: "60px",
          color: "#28a745",
          marginBottom: "10px"
        }}>
          ✅
        </div>

        {/* Heading */}
        <h3 style={{ fontWeight: "600", marginBottom: "10px" }}>
          Order Placed Successfully!
        </h3>

        {/* Sub text */}
        <p style={{ color: "#6c757d", fontSize: "15px" }}>
          Thank you for your purchase 🎉 <br />
          Your order has been placed and will be delivered soon.
        </p>

        {/* Button */}
        <Button
          color="success"
          className="mt-3 px-4"
          style={{
            borderRadius: "20px",
            fontWeight: "500"
          }}
          onClick={handleOkClick}
        >
          Continue Shopping
        </Button>

      </ModalBody>
    </Modal>
  );
}

export default OrderSuccess;