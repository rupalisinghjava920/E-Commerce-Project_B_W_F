import { useState } from 'react';
import { FaSearch  } from 'react-icons/fa';
import { Collapse, Navbar, NavbarToggler, Nav, Form, Input, Col, InputGroup, InputGroupText } from 'reactstrap';
import { useLocation } from 'react-router-dom';

function Header({ searchTerm, setSearchTerm }) {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const toggle = () => setIsOpen(!isOpen);


    if (location.pathname.startsWith('/user')) {
        return null;
    }

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    return (
        <div className="header-bar" style={{ width: '82vw', margin: '-25px', padding: '10px 110px', backgroundColor: 'white' }}>
             {/* <button className="btn btn-outline-secondary me-3" onClick={toggleSidebar}>
                <FaBars />
            </button> */}
            <Navbar dark expand="md" className="w-100" >
                {/* <NavbarBrand className='text-black'><FaShoppingCart style={{ marginRight: "6px", color: 'black', }} /><em>Online Shop</em></NavbarBrand> */}
                <NavbarToggler onClick={toggle} />
                <Collapse isOpen={isOpen} navbar>
                    <Nav className="ms-auto" navbar> </Nav>
                    <Nav>
                        <Col md={10} >
                            <Form inline>
                                <InputGroup style={{ maxWidth: "300px" }}>
                                    <InputGroupText>
                                        <FaSearch />
                                    </InputGroupText>
                                    <Input
                                        type="text"
                                        placeholder="Search"
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                    />
                                </InputGroup>
                            </Form>
                        </Col>
                    </Nav>
                </Collapse>
            </Navbar>

        </div>
    );
}

export default Header;