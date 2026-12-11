import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../../services/api"

import Button from "../../components/Button"
import TopBackground from "../../components/TopBackground"
import Trash from "../../assets/trash.svg"
import { AvatarUser, CardUsers, Container, ContainerUsers, Title, TrashIcon } from "./styles"

function ListUsers() {
    const [users, setUsers] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        async function getUsers() {
            const { data } = await api.get("/users")

            setUsers(data)
        }
        getUsers()
    }, [])

    async function deleteUser(id) {
        await api.delete(`/users/${id}`)

        const updatedUsers = users.filter( user => user.id !== id)
        setUsers(updatedUsers)
    }

    return (
        <Container>
            <TopBackground />
            <Title>Lista de Usuários</Title>

            <ContainerUsers>
                {users.map((user) => (
                    <CardUsers key={user.id}>
                        <AvatarUser src={`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=${user._id}`} alt="avatar-usuario" />
                        <div>
                            <h3>{user.name}</h3>
                            <p>{user.age}</p>
                            <p>{user.email}</p>
                        </div>
                        <TrashIcon src={Trash} alt="icone-lixo" onClick={() => deleteUser(user.id)}/>
                    </CardUsers>
                ))}
            </ContainerUsers>

            <Button type="button" onClick={() => navigate("/")}>Voltar</Button>
        </Container>
    )
}

export default ListUsers