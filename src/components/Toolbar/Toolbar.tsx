import { ELEMENT_TYPES, ELEMENT_DISPLAY_NAMES, type SelectedTool } from '../../models/types';
import { ToolButton } from './ToolButton';
import styles from './Toolbar.module.css';

interface ToolbarProps {
  selectedTool: SelectedTool;
  onSelectTool: (tool: SelectedTool) => void;
}

export function Toolbar({ selectedTool, onSelectTool }: ToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <h2 className={styles.heading}>Elementos</h2>
      <div className={styles.tools}>
        {ELEMENT_TYPES.map((type) => (
          <ToolButton
            key={type}
            type={type}
            label={ELEMENT_DISPLAY_NAMES[type]}
            isActive={selectedTool === type}
            onClick={() =>
              onSelectTool(selectedTool === type ? null : type)
            }
          />
        ))}
      </div>
    </div>
  );
}
