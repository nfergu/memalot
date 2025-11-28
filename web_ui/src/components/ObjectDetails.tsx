/**
 * ObjectDetails component displays full details for a single object, including referrer graph.
 */

import React, { useMemo } from 'react';
import { RsTree } from 'rstree-ui';
import 'rstree-ui/style.css';
import { ObjectDetails as ObjectDetailsType, ReferrerNode } from '../types/Report';
import { useTheme } from '../contexts/ThemeContext';
import './ObjectDetails.css';

interface ObjectDetailsProps {
  objectDetails: ObjectDetailsType;
  onClose: () => void;
}

interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

// Custom icons for the tree view
const ExpandIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.5 3L7.5 6L4.5 9" stroke="#98E2C6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

const CollapseIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 4.5L6 7.5L9 4.5" stroke="#98E2C6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

const FolderIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* List icon - horizontal lines representing list items */}
    <circle cx="2.5" cy="3.5" r="0.8" fill="#98E2C6"/>
    <path d="M4.5 3.5H11.5" stroke="#98E2C6" strokeWidth="1.2" strokeLinecap="round"/>
    <circle cx="2.5" cy="7" r="0.8" fill="#98E2C6"/>
    <path d="M4.5 7H11.5" stroke="#98E2C6" strokeWidth="1.2" strokeLinecap="round"/>
    <circle cx="2.5" cy="10.5" r="0.8" fill="#98E2C6"/>
    <path d="M4.5 10.5H11.5" stroke="#98E2C6" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const FileIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Hexagon icon - from Flaticon hexagon icon (outline style) */}
    <path d="M12,24c-.5,0-1-.12-1.46-.37l-7.97-4.27c-.98-.52-1.58-1.54-1.58-2.64V7.26c0-1.11,.61-2.12,1.59-2.65L10.55,.36c.91-.49,1.99-.49,2.9,0l7.96,4.25c.98,.52,1.59,1.54,1.59,2.65v9.46c0,1.11-.61,2.12-1.58,2.64l-7.96,4.27c-.46,.24-.96,.37-1.46,.37Zm0-22c-.17,0-.35,.04-.51,.13L3.53,6.38c-.33,.17-.53,.51-.53,.88v9.46c0,.37,.2,.71,.53,.88l7.97,4.27c.32,.17,.7,.17,1.02,0l7.96-4.27c.33-.17,.53-.51,.53-.88V7.26c0-.37-.2-.71-.53-.88h0L12.51,2.13c-.16-.08-.33-.13-.51-.13Z" fill="#98E2C6"/>
  </svg>
);

export const ObjectDetails: React.FC<ObjectDetailsProps> = ({
  objectDetails,
  onClose,
}) => {
  const { theme } = useTheme();

  const formatBytes = (bytes: number): string => {
    const units = ['B', 'KB', 'MB', 'GB'];
    let size = bytes;
    let unitIndex = 0;
    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }
    return `${size.toFixed(2)} ${units[unitIndex]}`;
  };

  const formatSize = (sizeBytes: { approxSize: number; upperBoundKnown: boolean; prefix: string }): string => {
    const formatted = formatBytes(sizeBytes.approxSize);
    const prefix = sizeBytes.prefix || '';
    const bound = sizeBytes.upperBoundKnown ? '' : ' (lower bound)';
    return `${prefix}${formatted}${bound}`;
  };

  // Convert referrer graph to tree structure for rstree-ui
  const treeData = useMemo(() => {
    if (!objectDetails.referrerGraph || objectDetails.referrerGraph.length === 0) {
      return [];
    }

    const nodes = objectDetails.referrerGraph;
    
    // Create a map of node ID to node
    const nodeMap = new Map<number, ReferrerNode>();
    nodes.forEach(node => {
      nodeMap.set(node.id, node);
    });

    // Build reverse referrer map: for each node, find what refers to it
    // In the referrer graph, if node A has referentIds = [B], that means A refers to B
    // So to find what refers to node B, we look for nodes whose referentIds contains B.id
    // This creates edges pointing TO the target (showing referrers)
    const referrerMap = new Map<number, number[]>();
    nodes.forEach(node => {
      nodes.forEach(otherNode => {
        // If otherNode refers to this node (otherNode.referentIds contains node.id)
        if (otherNode.id !== node.id && otherNode.referentIds.includes(node.id)) {
          if (!referrerMap.has(node.id)) {
            referrerMap.set(node.id, []);
          }
          referrerMap.get(node.id)!.push(otherNode.id);
        }
      });
    });

    // Start building trees from target nodes (the objects we're analyzing)
    // The tree will show what refers to the target, and what refers to those referrers, etc.
    const targetNodeIds = new Set<number>();
    nodes.forEach(node => {
      if (node.isTarget) {
        targetNodeIds.add(node.id);
      }
    });

    // If no target nodes found, use root nodes as starting points
    if (targetNodeIds.size === 0) {
      nodes.forEach(node => {
        if (node.isRoot) {
          targetNodeIds.add(node.id);
        }
      });
    }

    // If still no targets/roots, start from nodes with no referrers
    if (targetNodeIds.size === 0) {
      nodes.forEach(node => {
        if (!referrerMap.has(node.id) || referrerMap.get(node.id)!.length === 0) {
          targetNodeIds.add(node.id);
        }
      });
    }

    // Build tree recursively
    const buildTree = (nodeId: number, visited: Set<number>): TreeNode | null => {
      if (visited.has(nodeId)) {
        // Cycle detected, mark it
        const node = nodeMap.get(nodeId);
        if (!node) return null;
        return {
          id: nodeId.toString(),
          label: `${node.name} (id=${node.objectId}) [cycle]`,
        };
      }

      const node = nodeMap.get(nodeId);
      if (!node) return null;

      visited.add(nodeId);

      // Get referrers (what refers to this node) - these become children in the tree
      // showing the referrer chain
      const referrerIds = referrerMap.get(nodeId) || [];
      const children: TreeNode[] = [];
      // Use a copy of visited for each branch to allow same node in different branches
      // but prevent cycles within a single branch
      referrerIds.forEach(referrerId => {
        const referrerTree = buildTree(referrerId, new Set(visited));
        if (referrerTree) {
          children.push(referrerTree);
        }
      });

      visited.delete(nodeId);

      const label = `${node.name} (id=${node.objectId})${node.isTarget ? ' [target]' : ''}${node.isRoot ? ' [root]' : ''}`;

      const treeNode: TreeNode = {
        id: nodeId.toString(),
        label,
      };
      
      // Set children if there are any
      if (children.length > 0) {
        treeNode.children = children;
      }
      
      return treeNode;
    };

    // Build trees starting from target nodes
    // The tree structure will show: target -> referrers -> their referrers -> ...
    const trees: TreeNode[] = [];
    targetNodeIds.forEach(targetId => {
      const tree = buildTree(targetId, new Set());
      if (tree) {
        trees.push(tree);
      }
    });

    // If no trees built, try building from all nodes (fallback)
    if (trees.length === 0 && nodes.length > 0) {
      const firstNode = nodes[0];
      const tree = buildTree(firstNode.id, new Set());
      if (tree) {
        trees.push(tree);
      }
    }

    return trees;
  }, [objectDetails.referrerGraph]);

  const styles = {
    container: {
      marginTop: theme.spacing.xl,
      borderRadius: theme.radii.md,
      boxShadow: theme.shadows.md,
      backgroundColor: theme.colors.background.card,
      overflow: 'hidden' as const,
    },
    header: {
      padding: theme.spacing.lg,
      backgroundColor: theme.colors.background.secondary,
      borderBottom: `2px solid ${theme.colors.border.default}`,
      display: 'flex' as const,
      justifyContent: 'space-between' as const,
      alignItems: 'center' as const,
    },
    headerTitle: {
      fontSize: theme.typography.sizes.xl,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text.primary,
      fontFamily: theme.typography.fonts.heading,
    },
    headerSubtitle: {
      fontSize: theme.typography.sizes.sm,
      color: theme.colors.text.secondary,
      fontFamily: theme.typography.fonts.mono,
      marginTop: theme.spacing.xs,
    },
    closeButton: {
      padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      backgroundColor: theme.colors.background.tertiary,
      border: '1px solid #FFFFFF',
      borderRadius: theme.radii.md,
      color: theme.colors.text.primary,
      fontSize: theme.typography.sizes.sm,
      fontFamily: theme.typography.fonts.body,
      cursor: 'pointer' as const,
      transition: theme.transitions.fast,
    },
    closeButtonHover: {
      backgroundColor: theme.colors.background.hover,
      borderColor: theme.colors.border.default,
    },
    content: {
      padding: theme.spacing.lg,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
      fontSize: theme.typography.sizes.lg,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text.primary,
      fontFamily: theme.typography.fonts.heading,
      marginBottom: theme.spacing.md,
    },
    detailRow: {
      display: 'flex' as const,
      marginBottom: theme.spacing.sm,
      fontFamily: theme.typography.fonts.body,
    },
    detailLabel: {
      fontWeight: theme.typography.weights.semibold,
      color: theme.colors.text.secondary,
      minWidth: '150px',
      marginRight: theme.spacing.md,
      fontSize: theme.typography.sizes.sm,
    },
    detailValue: {
      color: theme.colors.text.primary,
      flex: 1,
      fontSize: theme.typography.sizes.sm,
    },
    detailValueMono: {
      fontFamily: theme.typography.fonts.mono,
      color: theme.colors.primary.cyan,
    },
    objectStr: {
      fontFamily: theme.typography.fonts.mono,
      fontSize: theme.typography.sizes.xs,
      color: theme.colors.text.secondary,
      backgroundColor: theme.colors.background.secondary,
      padding: theme.spacing.md,
      borderRadius: theme.radii.md,
      whiteSpace: 'pre-wrap' as const,
      wordBreak: 'break-word' as const,
      maxHeight: '300px',
      overflowY: 'auto' as const,
      marginTop: theme.spacing.xs,
    },
    stringRepRow: {
      display: 'flex' as const,
      flexDirection: 'column' as const,
      marginBottom: theme.spacing.sm,
      fontFamily: theme.typography.fonts.body,
    },
    treeContainer: {
      backgroundColor: theme.colors.background.secondary,
      padding: theme.spacing.md,
      borderRadius: theme.radii.md,
      minHeight: '200px',
      maxHeight: '600px',
      overflowY: 'auto' as const,
      color: theme.colors.text.primary,
    },
    noReferrers: {
      color: theme.colors.text.secondary,
      fontStyle: 'italic' as const,
      padding: theme.spacing.md,
    },
  };

  const [hoveredClose, setHoveredClose] = React.useState(false);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  
  // Collect all node IDs to expand the tree by default
  const getAllNodeIds = React.useCallback((nodes: TreeNode[]): string[] => {
    const ids: string[] = [];
    const traverse = (node: TreeNode) => {
      ids.push(node.id);
      if (node.children) {
        node.children.forEach(traverse);
      }
    };
    nodes.forEach(traverse);
    return ids;
  }, []);
  
  // Compute expanded IDs from treeData - expand all nodes by default
  const expandedIds = React.useMemo(() => {
    return getAllNodeIds(treeData);
  }, [treeData, getAllNodeIds]);
  
  const [expandedIdsState, setExpandedIds] = React.useState<string[]>(expandedIds);
  
  // Update expandedIds when treeData changes
  React.useEffect(() => {
    setExpandedIds(expandedIds);
  }, [expandedIds]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <div style={styles.headerTitle}>
            Object Details: {objectDetails.objectTypeName}
          </div>
          <div style={styles.headerSubtitle}>
            Report ID: {objectDetails.reportId} | Iteration: {objectDetails.iterationNumber} | Object ID: {objectDetails.objectId}
          </div>
        </div>
        <button
          style={{
            ...styles.closeButton,
            ...(hoveredClose ? styles.closeButtonHover : {}),
          }}
          onMouseEnter={() => setHoveredClose(true)}
          onMouseLeave={() => setHoveredClose(false)}
          onClick={onClose}
        >
          Close
        </button>
      </div>
      <div style={styles.content}>
        {/* Object Information */}
        <div style={styles.section}>
          <div style={styles.sectionTitle}>Object Information</div>
          <div style={styles.detailRow}>
            <div style={styles.detailLabel}>Type:</div>
            <div style={{ ...styles.detailValue, ...styles.detailValueMono }}>
              {objectDetails.objectTypeName}
            </div>
          </div>
          <div style={styles.detailRow}>
            <div style={styles.detailLabel}>Object ID:</div>
            <div style={{ ...styles.detailValue, ...styles.detailValueMono }}>
              {objectDetails.objectId}
            </div>
          </div>
          <div style={styles.detailRow}>
            <div style={styles.detailLabel}>Deep Size:</div>
            <div style={{ ...styles.detailValue, color: '#F1BF98' }}>
              {formatSize(objectDetails.deepSizeBytes)}
            </div>
          </div>
          <div style={styles.stringRepRow}>
            <div style={styles.detailLabel}>String Representation:</div>
            <div style={styles.objectStr}>{objectDetails.objectStr}</div>
          </div>
        </div>

        {/* Referrer Graph */}
        <div style={styles.section}>
          <div style={styles.sectionTitle}>Referrers</div>
          {!objectDetails.referrersChecked ? (
            <div style={styles.noReferrers}>
              Referrers were not checked. Set the check_referrers option to True to turn on referrer checking.
            </div>
          ) : !objectDetails.referrerGraph || objectDetails.referrerGraph.length === 0 ? (
            <div style={styles.noReferrers}>No referrers found.</div>
          ) : (
            <div style={styles.treeContainer}>
              <RsTree
                data={treeData}
                selectedIds={selectedIds}
                onSelect={setSelectedIds}
                expandedIds={expandedIdsState}
                onExpand={setExpandedIds}
                showIcons={true}
                virtualizeEnabled={false}
                multiSelect={false}
                checkable={false}
                className="rstree-dark-theme"
                treeLineClassName="rstree-blue border-dashed"
                treeNodeClassName="rstree-memalot-nodes"
                expandIcon={<ExpandIcon />}
                collapseIcon={<CollapseIcon />}
                folderIcon={<FolderIcon />}
                fileIcon={<FileIcon />}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

