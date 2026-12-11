import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import { Title, Container, Form, ContainerInputs, Input, InputLabel } from "./styles";
import TopBackground from "../../components/TopBackground";
import Button from "../../components/Button"

function Home() {
  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  const navigate = useNavigate()

  async function registerNewUser(){
    const data = await api.post("/users", {
      email: inputEmail.current.value,
      age: parseInt(inputAge.current.value),
      name: inputName.current.value,
    })

    console.log(data)
  }

  return (
    <Container>
      <TopBackground />


      <Form>
        <Title>Cadastrar Usuarios</Title>

        <ContainerInputs>
          <div>
            <InputLabel>
              Nome<span> *</span>
            </InputLabel>
            <Input type="text" placeholder="Nome do Usuário" ref={inputName} />
          </div>
          <div>
            <InputLabel>
              Idade<span> *</span>
            </InputLabel>
            <Input type="number" placeholder="Idade do Usuário" ref={inputAge} />
          </div>
        </ContainerInputs>

        <div style={{ width: "100%"}}>
          <InputLabel>
            E-mail<span> *</span>
          </InputLabel>
          <Input type="email" placeholder="E-mail do Usuário" ref={inputEmail} />
        </div>

        <Button type="button" onClick={registerNewUser} theme="primary">Cadastrar Usuário</Button>
      </Form>

        <Button type="button" onClick={() => navigate("/lista-usuarios")}>Ver Lista de Usuários</Button>

    </Container>
  )
}

export default Home
