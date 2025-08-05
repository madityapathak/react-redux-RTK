import React, { useState } from 'react';
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, } from 'react-native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import * as Yup from 'yup'
import { Formik } from 'formik'



function AddTodo() {
    const [input, setInput] = useState('')
    const dispatch = useDispatch()

    const addTodoHandler = (e) => {
        dispatch(addTodo(e.text))
        setInput('')
    }


    return (

        <Formik
            initialValues={{ text: '' }}
            onSubmit={(values, onSubmitProps) => {
                addTodoHandler(values);  // <-- actually call it
                onSubmitProps.resetForm()
            }}
        >
            {({
                values,
                errors,
                touched,
                isValid,
                handleChange,
                handleSubmit,
                handleReset,
            }) => (
                <View style={{ flex: 1, marginTop: 22 }}>
                    <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                        <TextInput
                            value={values.text}     //  <-- this cleans the form
                            onChangeText={handleChange('text')}
                            placeholder="Text"
                        ></TextInput>
                    </View>
                    <View>
                        <TouchableOpacity onPress={handleSubmit}>
                            <MaterialIcons name="post-add" size={40} color='white' />
                            <Text>Save</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </Formik>

    )
}


var styles = StyleSheet.create({

})

export default AddTodo