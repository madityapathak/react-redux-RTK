import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo } from "../features/todo/todoSlice";
import { TouchableOpacity, Text, View } from "react-native";

function Todos() {
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();

    return (
        <View>
            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Todos</Text>
            {todos.map((todo) => (
                <View key={todo.id} style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 5 }}>
                    <Text style={{ flex: 1 }}>{todo.text}</Text>
                    <TouchableOpacity
                        onPress={() => dispatch(removeTodo(todo.id))}
                        style={{ backgroundColor: 'red', padding: 5, borderRadius: 5 }}
                    >
                        <Text style={{ color: 'white' }}>X</Text>
                    </TouchableOpacity>
                </View>
            ))}
        </View>
    );
}

export default Todos;
