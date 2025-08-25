




import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, Button, StyleSheet, ScrollView,
  Image, TouchableOpacity, ActivityIndicator, FlatList, Alert
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { launchImageLibrary } from 'react-native-image-picker'; 

export default function QuestionBankScreen() {
  const [showForm, setShowForm] = useState(false);
  const [subjectList, setSubjectList] = useState([]);
  const [subject, setSubject] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [questionImage, setQuestionImage] = useState(null);
  const [loadingSubjects, setLoadingSubjects] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [options, setOptions] = useState({
    A: { text: '', image: null },
    B: { text: '', image: null },
    C: { text: '', image: null },
    D: { text: '', image: null },
  });

  const [correctAnswer, setCorrectAnswer] = useState('');

  useEffect(() => {
    fetch('https://api.rademo.in//subjects/subject')
      .then((res) => res.json())
      .then((data) => {
        setSubjectList(data);
        setLoadingSubjects(false);
      })
      .catch((err) => {
        console.error('Error fetching subjects:', err);
        setLoadingSubjects(false);
      });

    fetchQuestions();
  }, []);

  const fetchQuestions = () => {
    setLoadingQuestions(true);
    fetch('https://api.rademo.in//question')
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        setLoadingQuestions(false);
      })
      .catch((err) => {
        console.error('Error fetching questions:', err);
        setLoadingQuestions(false);
      });
  };

  const handleImagePick = async (setImage) => {
    const result = await launchImageLibrary({ mediaType: 'photo' });
    if (!result.didCancel && result.assets?.length > 0) {
      setImage(result.assets[0].uri);
    }
  };

  const handleOptionChange = (key, type, value) => {
    setOptions((prev) => ({
      ...prev,
      [key]: { ...prev[key], [type]: value },
    }));
  };

  const resetForm = () => {
    setSubject('');
    setQuestionText('');
    setQuestionImage(null);
    setOptions({
      A: { text: '', image: null },
      B: { text: '', image: null },
      C: { text: '', image: null },
      D: { text: '', image: null },
    });
    setCorrectAnswer('');
    setIsEditing(false);
    setEditingId(null);
  };

  const handleSave = () => {
    if (!subject || !questionText) {
      Alert.alert("Validation Error", "Subject and question text are required.");
      return;
    }
  
    if (!correctAnswer || !options[correctAnswer]?.text) {
      Alert.alert("Validation Error", "Please select a valid correct answer with non-empty text.");
      return;
    }
  
    const payload = {
      subject_id: subject,
      question: questionText,
      opt_a: options.A.text,
      opt_b: options.B.text,
      opt_c: options.C.text,
      opt_d: options.D.text,
      correct: correctAnswer,
      questionImage,
      optionsImage: {
        A: options.A.image,
        B: options.B.image,
        C: options.C.image,
        D: options.D.image,
      }
    };
  
    const url = isEditing
      ? `https://api.rademo.in//question/${editingId}`
      : 'https://api.rademo.in//question';
  
    const method = isEditing ? 'PUT' : 'POST';
  
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(`${isEditing ? 'Updated' : 'Saved'} Question:`, data);
        resetForm();
        setShowForm(false);
        fetchQuestions();
      })
      .catch((err) => console.error('Error saving question:', err));
  };
  
  const handleEdit = (item) => {
    setShowForm(true);
    setIsEditing(true);
    setEditingId(item.id);
    setSubject(item.subject_id || '');
    setQuestionText(item.question.replace(/<[^>]*>/g, ''));
    setOptions({
      A: { text: item.opt_a.replace(/<[^>]*>/g, ''), image: null },
      B: { text: item.opt_b.replace(/<[^>]*>/g, ''), image: null },
      C: { text: item.opt_c.replace(/<[^>]*>/g, ''), image: null },
      D: { text: item.opt_d.replace(/<[^>]*>/g, ''), image: null },
    });
    setCorrectAnswer(item.correct);
  };

  const handleDelete = (id) => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this question?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          fetch(`https://api.rademo.in//question/${id}`, {
            method: 'DELETE',
          })
            .then((res) => res.json())
            .then((data) => {
              console.log('Deleted Question:', data);
              fetchQuestions();
            })
            .catch((err) => console.error('Error deleting question:', err));
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.sectionHeader}>Saved Questions</Text>
      {loadingQuestions ? (
        <ActivityIndicator size="small" color="#000" />
      ) : questions.length === 0 ? (
        <Text>No questions available.</Text>
      ) : (
        <FlatList
          data={questions}
          keyExtractor={(item) => item.id?.toString()}
          renderItem={({ item }) => (
            <View style={styles.questionCard}>
              <Text style={styles.questionText}>{item.question.replace(/<[^>]*>/g, '')}</Text>
              <Text style={styles.optionText}>A: {item.opt_a.replace(/<[^>]*>/g, '')}</Text>
              <Text style={styles.optionText}>B: {item.opt_b.replace(/<[^>]*>/g, '')}</Text>
              <Text style={styles.optionText}>C: {item.opt_c.replace(/<[^>]*>/g, '')}</Text>
              <Text style={styles.optionText}>D: {item.opt_d.replace(/<[^>]*>/g, '')}</Text>
              <Text style={styles.correctText}>Correct: {item.correct}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 5 }}>
                <TouchableOpacity onPress={() => handleEdit(item)}>
                  <Text style={{ color: 'blue' }}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(item.id)}>
                  <Text style={{ color: 'red' }}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

      {!showForm && (
        <TouchableOpacity style={styles.addButton} onPress={() => setShowForm(true)}>
          <Text style={styles.addText}>+ Add Question</Text>
        </TouchableOpacity>
      )}

      {showForm && (
        <View style={styles.form}>
          <Text style={styles.header}>{isEditing ? 'Edit Question' : 'Create New Question'}</Text>

          <Text style={styles.label}>Subject *</Text>
          {loadingSubjects ? (
            <ActivityIndicator size="small" color="#007bff" />
          ) : (
            <Picker selectedValue={subject} onValueChange={setSubject} style={styles.picker}>
              <Picker.Item label="Select" value="" />
              {subjectList.map((subj) => (
                <Picker.Item
                  key={subj.id}
                  label={`${subj.SubjectName} (${subj.SubjectCode})`}
                  value={subj.id}
                />
              ))}
            </Picker>
          )}

          <Text style={styles.label}>Question *</Text>
          <TextInput
            placeholder="Enter your question"
            style={styles.input}
            multiline
            value={questionText}
            onChangeText={setQuestionText}
          />
          {questionImage && <Image source={{ uri: questionImage }} style={styles.image} />}
          <Button title="Add Question Image" onPress={() => handleImagePick(setQuestionImage)} />

          {['A', 'B', 'C', 'D'].map((key) => (
            <View key={key}>
              <Text style={styles.label}>Option {key} *</Text>
              <TextInput
                placeholder={`Option ${key}`}
                style={styles.input}
                value={options[key].text}
                onChangeText={(val) => handleOptionChange(key, 'text', val)}
              />
              {options[key].image && (
                <Image source={{ uri: options[key].image }} style={styles.image} />
              )}
              <Button
                title={`Add Image for Option ${key}`}
                onPress={() => handleImagePick((uri) => handleOptionChange(key, 'image', uri))}
              />
            </View>
          ))}

          <Text style={styles.label}>Correct Answer *</Text>
          <Picker selectedValue={correctAnswer} onValueChange={setCorrectAnswer} style={styles.picker}>
            <Picker.Item label="Select Correct Answer" value="" />
            <Picker.Item label="A" value="A" />
            <Picker.Item label="B" value="B" />
            <Picker.Item label="C" value="C" />
            <Picker.Item label="D" value="D" />
          </Picker>

          <View style={styles.buttonGroup}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveText}>{isEditing ? 'Update' : 'Save'} Question</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() => { resetForm(); setShowForm(false); }}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  questionCard: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  questionText: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  optionText: {
    marginLeft: 8,
  },
  correctText: {
    marginTop: 4,
    color: 'green',
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#28a745',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  addText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  form: {
    marginTop: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  label: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginTop: 4,
    marginBottom: 10,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginTop: 4,
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 150,
    marginVertical: 10,
    borderRadius: 8,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  saveButton: {
    flex: 1,
    marginRight: 8,
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: '#6c757d',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  cancelText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
