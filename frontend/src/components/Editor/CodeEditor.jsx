import { useEffect, useRef } from "react";
import { basicSetup, EditorView } from "codemirror";
import { EditorState } from "@codemirror/state";

const brainBoostTheme = EditorView.theme(
  {
    "&": {
      color: "#e6edf3",
      backgroundColor: "#0e0e12",
      height: "100%",
    },
    ".cm-content": {
      caretColor: "#7eec6d",
      padding: "12px 0",
    },
    ".cm-cursor, .cm-dropCursor": {
      borderLeftColor: "#7eec6d",
    },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
      backgroundColor: "rgba(126, 236, 109, 0.22)",
    },
    ".cm-gutters": {
      backgroundColor: "#141419",
      color: "#6e7681",
      border: "none",
      borderRight: "1px solid #24242d",
    },
    ".cm-activeLineGutter": {
      backgroundColor: "#1f2428",
      color: "#7eec6d",
    },
    ".cm-activeLine": {
      backgroundColor: "rgba(126, 236, 109, 0.05)",
    },
  },
  { dark: true }
);

const CodeEditor = ({ value, onChange }) => {
  const containerRef = useRef(null);
  const viewRef = useRef(null);
  const initialValueRef = useRef(value || "");
  const onChangeRef = useRef(onChange);
  const isRemoteUpdateRef = useRef(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!containerRef.current) return;

    const updateListener = EditorView.updateListener.of((update) => {
      if (update.docChanged && !isRemoteUpdateRef.current) {
        const nextCode = update.state.doc.toString();
        onChangeRef.current?.(nextCode);
      }
    });

    const state = EditorState.create({
      doc: initialValueRef.current,
      extensions: [basicSetup, brainBoostTheme, updateListener, EditorView.lineWrapping],
    });

    const view = new EditorView({
      state,
      parent: containerRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const currentDoc = view.state.doc.toString();
    if (value !== undefined && value !== currentDoc) {
      isRemoteUpdateRef.current = true;
      view.dispatch({
        changes: { from: 0, to: currentDoc.length, insert: value },
      });
      isRemoteUpdateRef.current = false;
    }
  }, [value]);

  return <div ref={containerRef} className="cm-editor-wrapper" />;
};

export default CodeEditor;
