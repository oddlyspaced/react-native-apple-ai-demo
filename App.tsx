/**
 * Apple Intelligence Demo App
 * @format
 */

import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useColorScheme,
  ActivityIndicator,
} from 'react-native';
import { apple } from '@react-native-ai/apple';
import {
  generateText,
  embed,
  experimental_transcribe as transcribe,
  experimental_generateSpeech as speech,
} from 'ai';
import { SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [prompt, setPrompt] = useState('');
  const [generatedText, setGeneratedText] = useState('');
  const [embedText, setEmbedText] = useState('');
  const [embedding, setEmbedding] = useState('');
  const [speechText, setSpeechText] = useState('');
  const [loading, setLoading] = useState({
    generate: false,
    embed: false,
    speech: false,
  });

  const handleGenerateText = async () => {
    if (!prompt.trim()) return;

    setLoading({ ...loading, generate: true });
    try {
      const { text } = await generateText({
        model: apple() as any,
        prompt: prompt,
      });
      setGeneratedText(text);
    } catch (error: any) {
      setGeneratedText(`Error: ${error?.message || 'Unknown error'}`);
    } finally {
      setLoading({ ...loading, generate: false });
    }
  };

  const handleGenerateEmbedding = async () => {
    if (!embedText.trim()) return;

    setLoading({ ...loading, embed: true });
    try {
      const { embedding: embeddingResult } = await embed({
        model: apple.textEmbeddingModel() as any,
        value: embedText,
      });
      setEmbedding(
        JSON.stringify(embeddingResult.slice(0, 5)) + '... (truncated)',
      );
    } catch (error: any) {
      setEmbedding(`Error: ${error?.message || 'Unknown error'}`);
    } finally {
      setLoading({ ...loading, embed: false });
    }
  };

  const handleGenerateSpeech = async () => {
    if (!speechText.trim()) return;

    setLoading({ ...loading, speech: true });
    try {
      const { audio } = await speech({
        model: apple.speechModel() as any,
        text: speechText,
      });
      // In a real app, you would play the audio here
      Alert.alert(
        'Success',
        'Speech generated successfully! (Audio playback not implemented in demo)',
      );
    } catch (error: any) {
      Alert.alert('Error', error?.message || 'Unknown error');
    } finally {
      setLoading({ ...loading, speech: false });
    }
  };

  const backgroundColor = isDarkMode ? '#000' : '#fff';
  const textColor = isDarkMode ? '#fff' : '#000';
  const cardBackground = isDarkMode ? '#1c1c1e' : '#f2f2f7';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.title, { color: textColor }]}>
          🍎 Apple Intelligence Demo
        </Text>

        {/* Text Generation Section */}
        <View style={[styles.card, { backgroundColor: cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>
            ✨ Text Generation
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                color: textColor,
                borderColor: isDarkMode ? '#38383a' : '#c6c6c8',
              },
            ]}
            placeholder="Enter your prompt..."
            placeholderTextColor={isDarkMode ? '#666' : '#999'}
            value={prompt}
            onChangeText={setPrompt}
            multiline
          />
          <TouchableOpacity
            style={[styles.button, loading.generate && styles.buttonDisabled]}
            onPress={handleGenerateText}
            disabled={loading.generate}
          >
            {loading.generate ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Generate Text</Text>
            )}
          </TouchableOpacity>
          {generatedText ? (
            <View
              style={[
                styles.output,
                { borderColor: isDarkMode ? '#38383a' : '#c6c6c8' },
              ]}
            >
              <Text style={[styles.outputLabel, { color: textColor }]}>
                Result:
              </Text>
              <Text style={[styles.outputText, { color: textColor }]}>
                {generatedText}
              </Text>
            </View>
          ) : null}
        </View>

        {/* Embeddings Section */}
        <View style={[styles.card, { backgroundColor: cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>
            🔢 Text Embeddings
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                color: textColor,
                borderColor: isDarkMode ? '#38383a' : '#c6c6c8',
              },
            ]}
            placeholder="Enter text to embed..."
            placeholderTextColor={isDarkMode ? '#666' : '#999'}
            value={embedText}
            onChangeText={setEmbedText}
          />
          <TouchableOpacity
            style={[styles.button, loading.embed && styles.buttonDisabled]}
            onPress={handleGenerateEmbedding}
            disabled={loading.embed}
          >
            {loading.embed ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Generate Embedding</Text>
            )}
          </TouchableOpacity>
          {embedding ? (
            <View
              style={[
                styles.output,
                { borderColor: isDarkMode ? '#38383a' : '#c6c6c8' },
              ]}
            >
              <Text style={[styles.outputLabel, { color: textColor }]}>
                Embedding:
              </Text>
              <Text
                style={[
                  styles.outputText,
                  { color: textColor, fontFamily: 'monospace' },
                ]}
              >
                {embedding}
              </Text>
            </View>
          ) : null}
        </View>

        {/* Text-to-Speech Section */}
        <View style={[styles.card, { backgroundColor: cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>
            🔊 Text-to-Speech
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                color: textColor,
                borderColor: isDarkMode ? '#38383a' : '#c6c6c8',
              },
            ]}
            placeholder="Enter text to speak..."
            placeholderTextColor={isDarkMode ? '#666' : '#999'}
            value={speechText}
            onChangeText={setSpeechText}
            multiline
          />
          <TouchableOpacity
            style={[styles.button, loading.speech && styles.buttonDisabled]}
            onPress={handleGenerateSpeech}
            disabled={loading.speech}
          >
            {loading.speech ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Generate Speech</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    minHeight: 50,
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  output: {
    marginTop: 12,
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
  },
  outputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  outputText: {
    fontSize: 15,
    lineHeight: 22,
  },
});

export default App;
