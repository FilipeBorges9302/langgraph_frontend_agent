export const alertDialog = {
    "name": "AlertDialog",
    "description": "Alert dialog component for informational messages, notifications, and alerts that need to be acknowledged by the user",
    "import": "import { AlertDialog } from '@coder/react-design-system';",
    "type": "molecule",
    "props": {
        "open": {
            "type": "boolean",
            "required": true,
            "description": "Whether the dialog is open"
        },
        "title": {
            "type": "string",
            "required": true,
            "description": "Dialog title"
        },
        "message": {
            "type": "string",
            "required": true,
            "description": "Main message content"
        },
        "description": {
            "type": "string",
            "required": false,
            "description": "Optional detailed description"
        },
        "variant": {
            "type": "union",
            "values": [
                "info",
                "warning",
                "error",
                "success"
            ],
            "required": false,
            "default": "info",
            "description": "Visual variant that affects styling and icon"
        },
        "actionText": {
            "type": "string",
            "required": false,
            "default": "OK",
            "description": "Text for the action button (defaults to 'OK')"
        },
        "loadingText": {
            "type": "string",
            "required": false,
            "description": "Text shown when loading"
        },
        "onAction": {
            "type": "function",
            "typeString": "() => void",
            "required": false,
            "description": "Function called when user acknowledges the alert"
        },
        "onClose": {
            "type": "function",
            "typeString": "() => void",
            "required": true,
            "description": "Function called when dialog is closed (X button, backdrop, or escape)"
        },
        "actionButtonVariant": {
            "type": "union",
            "values": [
                "text",
                "outlined",
                "contained"
            ],
            "required": false,
            "default": "contained",
            "description": "Custom action button variant"
        },
        "disableAction": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether to disable the action button"
        },
        "showActionButton": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether to show the action button (if false, only close X is available)"
        },
        "destructive": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether the action is destructive (uses error color)"
        },
        "loading": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether the primary action is in loading state"
        },
        "showIcon": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether to show the variant icon"
        },
        "iconLayout": {
            "type": "union",
            "values": [
                "inline",
                "centered",
                "large-centered"
            ],
            "required": false,
            "default": "centered",
            "description": "Icon layout style"
        },
        "showCloseButton": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether to show the close X button"
        },
        "closeOnBackdrop": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether clicking backdrop closes the dialog (more permissive for alerts)"
        },
        "closeOnEscape": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether pressing escape closes the dialog"
        }
    },
    "examples": [
        "<AlertDialog\n  open={open}\n  title=\"Success\"\n  message=\"Your file has been uploaded successfully.\"\n  onClose={() => setOpen(false)}\n  variant=\"success\"\n  actionText=\"Great!\"\n/>",
        "<AlertDialog\n  open={open}\n  title=\"Connection Error\"\n  message=\"Unable to connect to the server.\"\n  description=\"Please check your internet connection and try again.\"\n  variant=\"error\"\n  actionText=\"I understand\"\n  onClose={() => setOpen(false)}\n/>",
        "<AlertDialog\n  open={open}\n  title=\"File is Locked\"\n  message=\"The file is locked. If you need any changes please contact us.\"\n  variant=\"error\"\n  onClose={() => setOpen(false)}\n/>",
        "<AlertDialog\n  open={open}\n  title=\"Information\"\n  message=\"This alert only has a close button.\"\n  description=\"Sometimes you just need to show information without requiring explicit acknowledgment.\"\n  variant=\"info\"\n  showActionButton={false}\n  onClose={() => setOpen(false)}\n/>"
    ],
    "figmaMapping": {
        "Alert Dialog": {
            "variants": [
                "Info",
                "Warning",
                "Error",
                "Success",
                "With Action",
                "Close Only"
            ],
            "properties": {
                "variant": "variant",
                "title": "title",
                "message": "message",
                "description": "description",
                "actionText": "actionText",
                "showActionButton": "showActionButton",
                "destructive": "destructive",
                "iconLayout": "iconLayout"
            }
        }
    },
    "accessibility": {
        "required": [
            "alert-dialog",
            "dialog-title",
            "dialog-content",
            "action-buttons"
        ],
        "aria": "Provides dialog role with proper ARIA labeling and focus management",
        "keyboard": "Escape key closes dialog, focus trapped within dialog",
        "screenReader": "Announces dialog opening and content hierarchy"
    },
    "bestPractices": [
        "Use appropriate variants for different message types (success, error, warning, info)",
        "Provide clear, actionable messages that users can understand",
        "Use AlertDialog for notifications that just need acknowledgment",
        "Consider auto-close behavior for success messages",
        "Use ConfirmDialog for actions that require explicit confirmation",
        "Provide meaningful action button text instead of generic 'OK'",
        "Handle focus management properly when opening/closing",
        "Use destructive prop for high-impact negative actions"
    ]
}
export const baseDialog = {
    "name": "BaseDialog",
    "description": "Foundation dialog component providing common functionality and styling for all dialog types",
    "import": "import { BaseDialog } from '@coder/react-design-system';",
    "type": "molecule",
    "props": {
        "open": {
            "type": "boolean",
            "required": true,
            "description": "Whether the dialog is open"
        },
        "title": {
            "type": "string",
            "required": true,
            "description": "Dialog title"
        },
        "message": {
            "type": "string",
            "required": true,
            "description": "Main message content"
        },
        "description": {
            "type": "string",
            "required": false,
            "description": "Optional detailed description"
        },
        "type": {
            "type": "union",
            "values": [
                "alert",
                "confirm"
            ],
            "required": false,
            "default": "alert",
            "description": "Dialog type - affects button configuration"
        },
        "variant": {
            "type": "union",
            "values": [
                "info",
                "warning",
                "error",
                "success"
            ],
            "required": false,
            "default": "info",
            "description": "Visual variant that affects styling and icon"
        },
        "primaryText": {
            "type": "string",
            "required": false,
            "default": "OK",
            "description": "Text for the primary action button"
        },
        "secondaryText": {
            "type": "string",
            "required": false,
            "default": "Cancel",
            "description": "Text for the secondary action button (confirm type only)"
        },
        "loadingText": {
            "type": "string",
            "required": false,
            "description": "Text shown when loading"
        },
        "onPrimaryAction": {
            "type": "function",
            "typeString": "() => void",
            "required": true,
            "description": "Function called when user clicks primary action"
        },
        "onSecondaryAction": {
            "type": "function",
            "typeString": "() => void",
            "required": false,
            "description": "Function called when user clicks secondary action (confirm type only)"
        },
        "loading": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether the primary action is loading"
        },
        "showIcon": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether to show the variant icon"
        },
        "iconLayout": {
            "type": "union",
            "values": [
                "inline",
                "centered",
                "large-centered"
            ],
            "required": false,
            "default": "centered",
            "description": "Icon layout style"
        },
        "primaryButtonVariant": {
            "type": "union",
            "values": [
                "text",
                "outlined",
                "contained"
            ],
            "required": false,
            "default": "contained",
            "description": "Custom primary button variant"
        },
        "secondaryButtonVariant": {
            "type": "union",
            "values": [
                "text",
                "outlined",
                "contained"
            ],
            "required": false,
            "default": "text",
            "description": "Custom secondary button variant"
        },
        "disablePrimary": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether to disable the primary button"
        },
        "disableSecondary": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether to disable the secondary button"
        },
        "onClose": {
            "type": "function",
            "typeString": "() => void",
            "required": false,
            "description": "Optional custom close handler"
        },
        "destructive": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether the primary action is destructive (uses error color)"
        },
        "showCloseButton": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether to show the close X button in header"
        },
        "closeOnBackdrop": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether clicking backdrop closes the dialog"
        },
        "closeOnEscape": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether pressing escape closes the dialog"
        }
    },
    "examples": [
        "<BaseDialog\n  open={open}\n  title=\"Confirm Action\"\n  message=\"Are you sure you want to proceed?\"\n  type=\"confirm\"\n  variant=\"warning\"\n  primaryText=\"Confirm\"\n  secondaryText=\"Cancel\"\n  onPrimaryAction={handleConfirm}\n  onSecondaryAction={handleCancel}\n/>",
        "<BaseDialog\n  open={open}\n  title=\"Success\"\n  message=\"Operation completed successfully!\"\n  type=\"alert\"\n  variant=\"success\"\n  primaryText=\"Great!\"\n  onPrimaryAction={handleClose}\n/>",
        "<BaseDialog\n  open={open}\n  title=\"Delete Item\"\n  message=\"This action cannot be undone.\"\n  description=\"All related data will be permanently removed.\"\n  type=\"confirm\"\n  variant=\"error\"\n  destructive={true}\n  primaryText=\"Delete\"\n  secondaryText=\"Cancel\"\n  iconLayout=\"large-centered\"\n  onPrimaryAction={handleDelete}\n  onSecondaryAction={handleCancel}\n/>",
        "<BaseDialog\n  open={open}\n  title=\"Processing\"\n  message=\"Please wait while we process your request...\"\n  type=\"alert\"\n  variant=\"info\"\n  loading={true}\n  primaryText=\"Processing...\"\n  disablePrimary={true}\n  onPrimaryAction={() => {}}\n  showCloseButton={false}\n/>"
    ],
    "figmaMapping": {
        "Base Dialog": {
            "variants": [
                "Alert",
                "Confirm",
                "Loading",
                "Destructive",
                "Success",
                "Error",
                "Warning",
                "Info"
            ],
            "properties": {
                "type": "type",
                "variant": "variant",
                "title": "title",
                "message": "message",
                "description": "description",
                "primaryText": "primaryText",
                "secondaryText": "secondaryText",
                "loading": "loading",
                "destructive": "destructive",
                "iconLayout": "iconLayout"
            }
        }
    },
    "accessibility": {
        "required": [
            "dialog-role",
            "dialog-title",
            "dialog-content",
            "action-buttons",
            "focus-management"
        ],
        "aria": "Provides comprehensive dialog accessibility with proper ARIA labeling and focus management",
        "keyboard": "Escape key closes dialog, Tab navigation within dialog, Enter activates primary action",
        "screenReader": "Announces dialog opening, content hierarchy, and button states"
    },
    "bestPractices": [
        "Use as foundation for building specialized dialog components",
        "Always provide clear and actionable primary button text",
        "Use appropriate variants to match the message type",
        "Handle loading states properly with loading prop and disabled buttons",
        "Use destructive prop for actions that cannot be undone",
        "Implement proper focus management for accessibility",
        "Use iconLayout effectively for visual hierarchy",
        "Consider closeOnBackdrop and closeOnEscape based on dialog importance",
        "Provide meaningful descriptions for complex actions"
    ]
}
export const companySelection = {
    "name": "CompanySelection",
    "description": "Complete company selection organism that provides searchable company list with optional commenting functionality for business workflows",
    "import": "import { CompanySelection } from '@coder/react-design-system';",
    "type": "organism",
    "props": {
        "generateData": {
            "type": "function",
            "typeString": "GenerateDataFn<CompanySelectionListItemDetailsProps>",
            "required": true,
            "description": "Function to generate company data for the searchable list"
        },
        "generateComments": {
            "type": "function",
            "typeString": "GenerateDataFn<CommentType>",
            "required": true,
            "description": "Function to generate comments data for the comment dialog"
        },
        "onCommentSubmit": {
            "type": "function",
            "typeString": "(companyId: string, comment: string) => void",
            "required": false,
            "description": "Function called when a comment is submitted for a company"
        },
        "onCompanySelect": {
            "type": "function",
            "typeString": "(companyId: string) => void",
            "required": false,
            "description": "Function called when a company is selected from the list"
        },
        "containerProps": {
            "type": "object",
            "typeString": "{ maxWidth?: Sizes; minWidth?: Sizes; height?: string; }",
            "required": false,
            "default": "{ maxWidth: \"lg\", minWidth: \"xs\", height: \"400px\" }",
            "description": "Container sizing and layout configuration for the main company list"
        },
        "dialogContainerProps": {
            "type": "object",
            "typeString": "{ maxWidth?: Sizes; minWidth?: Sizes; height?: string; }",
            "required": false,
            "default": "{ maxWidth: \"md\", minWidth: \"xs\", height: \"400px\" }",
            "description": "Container sizing and layout configuration for the comment dialog"
        },
        "displayTitle": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether to display the main title above the company selection interface"
        },
        "displayTableTitle": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether to display the table/list title header"
        },
        "canComment": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether users can add comments to companies (shows comment icon when true)"
        }
    },
    "examples": [
        "<CompanySelection\n  generateData={generateCompanyData}\n  generateComments={generateCompanyComments}\n  onCompanySelect={(companyId) => {\n    setSelectedCompany(companyId);\n    navigateToCompanyDashboard(companyId);\n  }}\n  displayTitle={true}\n  displayTableTitle={true}\n  containerProps={{\n    maxWidth: \"xl\",\n    height: \"500px\"\n  }}\n/>",
        "<CompanySelection\n  generateData={generateCompanyData}\n  generateComments={generateCompanyComments}\n  onCompanySelect={handleCompanySelection}\n  onCommentSubmit={handleCommentSubmission}\n  canComment={true}\n  displayTitle={false}\n  containerProps={{\n    maxWidth: \"md\",\n    height: \"400px\"\n  }}\n  dialogContainerProps={{\n    maxWidth: \"sm\",\n    height: \"300px\"\n  }}\n/>",
        "<CompanySelection\n  generateData={generateApprovedCompanies}\n  generateComments={generateCompanyFeedback}\n  onCompanySelect={(companyId) => {\n    dispatch(selectCompany(companyId));\n    setActiveStep(2);\n  }}\n  onCommentSubmit={async (companyId, comment) => {\n    await submitCompanyFeedback(companyId, comment);\n    showSuccessNotification('Comment submitted successfully');\n  }}\n  displayTitle={true}\n  displayTableTitle={true}\n  canComment={hasCommentPermission}\n  containerProps={{\n    maxWidth: \"lg\",\n    minWidth: \"sm\",\n    height: \"450px\"\n  }}\n/>",
        "<CompanySelection\n  generateData={generateFilteredCompanies}\n  generateComments={generateInternalNotes}\n  onCompanySelect={handleCompanySelection}\n  displayTitle={false}\n  displayTableTitle={false}\n  containerProps={{\n    maxWidth: \"sm\",\n    height: \"350px\"\n  }}\n/>"
    ],
    "figmaMapping": {
        "Company Selection": {
            "variants": [
                "With Comments",
                "Without Comments",
                "With Title",
                "Compact View",
                "Extended View",
                "Admin Mode"
            ],
            "properties": {
                "displayTitle": "displayTitle",
                "displayTableTitle": "displayTableTitle",
                "canComment": "canComment",
                "containerSize": "containerProps.maxWidth",
                "height": "containerProps.height",
                "dialogSize": "dialogContainerProps.maxWidth"
            }
        }
    },
    "accessibility": {
        "required": [
            "region-role",
            "company-selection",
            "search-functionality",
            "keyboard-navigation",
            "comment-accessibility"
        ],
        "aria": "Provides region role with aria-labelledby for company selection area, proper labeling for search and comment functions",
        "keyboard": "Full keyboard navigation for company list, search input, and comment dialog, with proper focus management",
        "screenReader": "Announces company selection purpose, search functionality, comment availability, and interaction states"
    },
    "bestPractices": [
        "Use CompanySelection when users need to choose from a large list of companies with search capability",
        "Enable canComment only when users have permission and commenting is relevant to the workflow",
        "Provide meaningful onCompanySelect handlers that navigate or update application state appropriately",
        "Use appropriate containerProps sizing based on available screen space and context",
        "Implement proper error handling in generateData and generateComments functions",
        "Handle loading states gracefully in both company list and comment submission",
        "Use displayTitle=true for standalone company selection screens",
        "Set displayTableTitle=false for embedded or compact layouts",
        "Implement proper validation and sanitization for comment submissions",
        "Consider user permissions when enabling comment functionality",
        "Use dialogContainerProps to ensure comment dialog fits well within the overall layout",
        "Handle empty states gracefully when no companies match search criteria",
        "Implement proper success/error feedback for comment submissions",
        "Consider internationalization for all user-facing text using useTranslation",
        "Ensure generateData function supports efficient filtering for search functionality",
        "Test responsive behavior across different container sizes and screen dimensions"
    ]
}
export const confirmDialog = {
    "name": "ConfirmDialog",
    "description": "Confirmation dialog component for actions that require explicit user confirmation with consequences",
    "import": "import { ConfirmDialog } from '@coder/react-design-system';",
    "type": "molecule",
    "props": {
        "open": {
            "type": "boolean",
            "required": true,
            "description": "Whether the dialog is open"
        },
        "title": {
            "type": "string",
            "required": true,
            "description": "Dialog title"
        },
        "message": {
            "type": "string",
            "required": true,
            "description": "Main message content"
        },
        "description": {
            "type": "string",
            "required": false,
            "description": "Optional detailed description"
        },
        "type": {
            "type": "union",
            "values": [
                "alert",
                "confirm"
            ],
            "required": false,
            "description": "Dialog type - affects button configuration (auto-detected based on onCancel presence)"
        },
        "variant": {
            "type": "union",
            "values": [
                "info",
                "warning",
                "error",
                "success"
            ],
            "required": false,
            "default": "info",
            "description": "Visual variant that affects styling and icon"
        },
        "confirmText": {
            "type": "string",
            "required": false,
            "default": "Confirm",
            "description": "Text for the primary action button (confirm/OK)"
        },
        "cancelText": {
            "type": "string",
            "required": false,
            "default": "Cancel",
            "description": "Text for the cancel button (only for confirm type)"
        },
        "loadingText": {
            "type": "string",
            "required": false,
            "description": "Text shown when loading"
        },
        "onConfirm": {
            "type": "function",
            "typeString": "() => void",
            "required": true,
            "description": "Function called when user confirms/accepts"
        },
        "onCancel": {
            "type": "function",
            "typeString": "() => void",
            "required": false,
            "description": "Function called when user cancels (optional - if not provided, acts as alert)"
        },
        "confirmButtonVariant": {
            "type": "union",
            "values": [
                "text",
                "outlined",
                "contained"
            ],
            "required": false,
            "default": "contained",
            "description": "Custom confirm button variant"
        },
        "cancelButtonVariant": {
            "type": "union",
            "values": [
                "text",
                "outlined",
                "contained"
            ],
            "required": false,
            "default": "outlined",
            "description": "Custom cancel button variant"
        },
        "disableConfirm": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether to disable the confirm button"
        },
        "disableCancel": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether to disable the cancel button"
        },
        "destructive": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether the confirm action is destructive (uses error color)"
        },
        "loading": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether the confirm action is in loading state"
        },
        "showIcon": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether to show the variant icon"
        },
        "iconLayout": {
            "type": "union",
            "values": [
                "inline",
                "centered",
                "large-centered"
            ],
            "required": false,
            "default": "centered",
            "description": "Icon layout style"
        },
        "showCloseButton": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether to show the close X button"
        },
        "closeOnBackdrop": {
            "type": "boolean",
            "required": false,
            "description": "Whether clicking backdrop closes the dialog (auto-set based on dialog type)"
        },
        "closeOnEscape": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether pressing escape closes the dialog"
        }
    },
    "examples": [
        "<ConfirmDialog\n  open={open}\n  title=\"Delete Item\"\n  message=\"Are you sure you want to delete this item?\"\n  description=\"This action cannot be undone.\"\n  variant=\"error\"\n  destructive={true}\n  confirmText=\"Delete\"\n  cancelText=\"Cancel\"\n  onConfirm={handleDelete}\n  onCancel={() => setOpen(false)}\n/>",
        "<ConfirmDialog\n  open={open}\n  title=\"Save Changes\"\n  message=\"Do you want to save your changes before leaving?\"\n  variant=\"warning\"\n  confirmText=\"Save\"\n  cancelText=\"Don't Save\"\n  onConfirm={handleSave}\n  onCancel={handleDiscard}\n/>",
        "<ConfirmDialog\n  open={open}\n  title=\"Confirm Logout\"\n  message=\"Are you sure you want to log out?\"\n  description=\"You will need to sign in again to access your account.\"\n  variant=\"info\"\n  confirmText=\"Log Out\"\n  cancelText=\"Stay Signed In\"\n  onConfirm={handleLogout}\n  onCancel={() => setOpen(false)}\n/>",
        "<ConfirmDialog\n  open={open}\n  title=\"Clear All Data\"\n  message=\"This will permanently delete all your data.\"\n  description=\"All projects, files, and settings will be removed from your account.\"\n  variant=\"error\"\n  destructive={true}\n  iconLayout=\"large-centered\"\n  confirmText=\"Clear All Data\"\n  cancelText=\"Keep Data\"\n  loading={isClearing}\n  onConfirm={handleClearAll}\n  onCancel={() => setOpen(false)}\n/>"
    ],
    "figmaMapping": {
        "Confirm Dialog": {
            "variants": [
                "Delete Confirmation",
                "Save Changes",
                "Logout",
                "Destructive Action",
                "Warning"
            ],
            "properties": {
                "variant": "variant",
                "title": "title",
                "message": "message",
                "description": "description",
                "confirmText": "confirmText",
                "cancelText": "cancelText",
                "destructive": "destructive",
                "iconLayout": "iconLayout",
                "loading": "loading"
            }
        }
    },
    "accessibility": {
        "required": [
            "confirm-dialog",
            "dialog-title",
            "dialog-content",
            "confirm-button",
            "cancel-button"
        ],
        "aria": "Provides dialog role with proper ARIA labeling and focus management",
        "keyboard": "Escape key cancels, Enter confirms, Tab navigation between buttons",
        "screenReader": "Announces dialog purpose and available actions clearly"
    },
    "bestPractices": [
        "Use ConfirmDialog for actions that have consequences (delete, save, logout)",
        "Use AlertDialog for simple notifications that just need acknowledgment",
        "Always provide clear descriptions for destructive actions",
        "Use appropriate variants (error for destructive, warning for potentially harmful)",
        "Make confirm/cancel button text specific to the action",
        "Use destructive prop for irreversible actions",
        "Handle loading states during async operations",
        "Consider iconLayout for visual impact (large-centered for destructive)",
        "Provide onCancel even if it just closes the dialog",
        "Use closeOnBackdrop=false for important confirmations"
    ]
}
export const dialogWrapper = {
    "name": "DialogWrapper",
    "description": "Custom Dialog component wrapper that extends Material-UI Dialog with design system patterns and enhanced functionality",
    "import": "import { DialogWrapper } from '@coder/react-design-system';",
    "type": "molecule",
    "props": {
        "open": {
            "type": "boolean",
            "required": true,
            "description": "Whether the dialog is open"
        },
        "onClose": {
            "type": "function",
            "typeString": "() => void",
            "required": true,
            "description": "Function called when the dialog should close"
        },
        "title": {
            "type": "string",
            "required": false,
            "description": "Dialog title"
        },
        "size": {
            "type": "union",
            "values": [
                "xs",
                "sm",
                "md",
                "lg",
                "xl",
                "fullscreen"
            ],
            "required": false,
            "default": "md",
            "description": "Dialog size variant"
        },
        "children": {
            "type": "node",
            "typeString": "React.ReactNode",
            "required": true,
            "description": "Dialog content"
        },
        "actions": {
            "type": "node",
            "typeString": "React.ReactNode",
            "required": false,
            "description": "Action buttons or custom actions"
        },
        "closeOnBackdrop": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether clicking the backdrop closes the dialog"
        },
        "closeOnEscape": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether pressing escape closes the dialog"
        },
        "showCloseButton": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether to show the close button"
        },
        "closeButtonAriaLabel": {
            "type": "string",
            "required": false,
            "default": "Close dialog",
            "description": "Custom close button aria-label"
        },
        "scroll": {
            "type": "union",
            "values": [
                "paper",
                "body"
            ],
            "required": false,
            "default": "paper",
            "description": "Whether the dialog content should scroll"
        },
        "id": {
            "type": "string",
            "required": false,
            "default": "dialog",
            "description": "Custom dialog ID for accessibility"
        },
        "disablePortal": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether to disable the portal (for testing)"
        },
        "titleProps": {
            "type": "object",
            "typeString": "Record<string, unknown>",
            "required": false,
            "description": "Additional props for DialogTitle"
        },
        "contentProps": {
            "type": "object",
            "typeString": "Record<string, unknown>",
            "required": false,
            "description": "Additional props for DialogContent"
        },
        "actionsProps": {
            "type": "object",
            "typeString": "Record<string, unknown>",
            "required": false,
            "description": "Additional props for DialogActions"
        }
    },
    "examples": [
        "<Dialog open={open} onClose={handleClose} title=\"Confirm Action\">\n  <Typography variant=\"body1\">\n    Are you sure you want to proceed with this action?\n  </Typography>\n</Dialog>",
        "<Dialog \n  open={open} \n  onClose={handleClose}\n  title=\"Settings\"\n  size=\"lg\"\n  actions={\n    <>\n      <Button onClick={handleClose}>Cancel</Button>\n      <Button onClick={handleSave} variant=\"contained\">\n        Save Changes\n      </Button>\n    </>\n  }\n>\n  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>\n    <TextField label=\"Username\" fullWidth />\n    <TextField label=\"Email\" type=\"email\" fullWidth />\n    <FormControlLabel\n      control={<Checkbox />}\n      label=\"Enable notifications\"\n    />\n  </Box>\n</Dialog>",
        "<Dialog\n  open={open}\n  onClose={handleClose}\n  title=\"Data Export\"\n  size=\"xl\"\n  closeOnBackdrop={false}\n  showCloseButton={false}\n  actions={\n    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'space-between', width: '100%' }}>\n      <Button onClick={handleCancel} variant=\"outlined\">\n        Cancel Export\n      </Button>\n      <Box sx={{ display: 'flex', gap: 1 }}>\n        <Button onClick={handleExportCSV}>\n          Export as CSV\n        </Button>\n        <Button onClick={handleExportPDF} variant=\"contained\">\n          Export as PDF\n        </Button>\n      </Box>\n    </Box>\n  }\n>\n  <DataTable\n    data={exportData}\n    columns={exportColumns}\n    loading={isLoadingData}\n  />\n</Dialog>",
        "<Dialog\n  open={open}\n  onClose={handleClose}\n  size=\"fullscreen\"\n  scroll=\"body\"\n  closeButtonAriaLabel=\"Close full screen dialog\"\n>\n  <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>\n    <AppBar position=\"static\" color=\"transparent\" elevation={0}>\n      <Toolbar>\n        <Typography variant=\"h6\" sx={{ flexGrow: 1 }}>\n          Full Screen View\n        </Typography>\n        <IconButton onClick={handleClose}>\n          <CloseIcon />\n        </IconButton>\n      </Toolbar>\n    </AppBar>\n    <Box sx={{ flexGrow: 1, p: 3 }}>\n      <Typography variant=\"body1\">\n        Full screen dialog content goes here.\n      </Typography>\n    </Box>\n  </Box>\n</Dialog>"
    ],
    "figmaMapping": {
        "Dialog": {
            "variants": [
                "Small",
                "Medium",
                "Large",
                "Full Screen",
                "With Actions",
                "Without Close Button"
            ],
            "properties": {
                "size": "size",
                "title": "title",
                "hasActions": "actions",
                "showCloseButton": "showCloseButton",
                "closeOnBackdrop": "closeOnBackdrop"
            }
        }
    },
    "accessibility": {
        "required": [
            "dialog-role",
            "dialog-title",
            "dialog-content",
            "focus-management",
            "close-button"
        ],
        "aria": "Automatically provides dialog role, aria-labelledby, and aria-describedby attributes",
        "keyboard": "Escape key closes dialog (if enabled), focus trapped within dialog, Tab navigation",
        "screenReader": "Announces dialog opening, proper content hierarchy, and available actions"
    },
    "bestPractices": [
        "Always provide a meaningful title for accessibility",
        "Use appropriate size based on content complexity (sm for simple dialogs, lg for complex forms)",
        "Consider closeOnBackdrop behavior based on dialog importance (false for critical actions)",
        "Provide clear action buttons in the actions prop for user guidance",
        "Handle focus management properly when opening/closing dialogs",
        "Use fullscreen size for mobile or complex interfaces",
        "Implement proper loading states for async operations",
        "Keep dialog content focused and avoid overwhelming users",
        "Use scroll='body' for very long content that needs to scroll",
        "Provide meaningful close button aria-labels for different contexts",
        "Consider disablePortal for testing scenarios",
        "Use titleProps, contentProps, and actionsProps for fine-tuned styling"
    ]
}
export const formDialog = {
    "name": "FormDialog",
    "description": "Form dialog component for modal forms that work with external form elements, providing visual feedback and form association",
    "import": "import { FormDialog } from '@coder/react-design-system';",
    "type": "molecule",
    "props": {
        "open": {
            "type": "boolean",
            "required": true,
            "description": "Whether the dialog is open"
        },
        "title": {
            "type": "string",
            "required": true,
            "description": "Dialog title"
        },
        "children": {
            "type": "node",
            "typeString": "React.ReactNode",
            "required": true,
            "description": "Form content - should contain form elements that handle their own submission"
        },
        "onCancel": {
            "type": "function",
            "typeString": "() => void",
            "required": true,
            "description": "Function called when form is cancelled"
        },
        "loading": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether the form submission is loading"
        },
        "submitText": {
            "type": "string",
            "required": false,
            "default": "Submit",
            "description": "Text for the submit button"
        },
        "cancelText": {
            "type": "string",
            "required": false,
            "default": "Cancel",
            "description": "Text for the cancel button"
        },
        "loadingText": {
            "type": "string",
            "required": false,
            "default": "Processing...",
            "description": "Text shown when form is loading"
        },
        "disableSubmit": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether the submit button is disabled"
        },
        "disableCancel": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether the cancel button is disabled"
        },
        "submitButtonVariant": {
            "type": "union",
            "values": [
                "text",
                "outlined",
                "contained"
            ],
            "required": false,
            "default": "contained",
            "description": "Submit button variant"
        },
        "cancelButtonVariant": {
            "type": "union",
            "values": [
                "text",
                "outlined",
                "contained"
            ],
            "required": false,
            "default": "outlined",
            "description": "Cancel button variant"
        },
        "submitButtonColor": {
            "type": "union",
            "values": [
                "primary",
                "secondary",
                "success",
                "error",
                "info",
                "warning"
            ],
            "required": false,
            "default": "primary",
            "description": "Submit button color"
        },
        "showSubmitSpinner": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether to show loading spinner on submit button"
        },
        "variant": {
            "type": "union",
            "values": [
                "info",
                "warning",
                "error",
                "success"
            ],
            "required": false,
            "default": "info",
            "description": "Visual variant that affects styling and icon"
        },
        "showIcon": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether to show the variant icon"
        },
        "iconLayout": {
            "type": "union",
            "values": [
                "inline",
                "centered",
                "large-centered"
            ],
            "required": false,
            "default": "large-centered",
            "description": "Icon layout style"
        },
        "destructive": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether the submit action is destructive (uses error color)"
        },
        "formId": {
            "type": "string",
            "required": false,
            "description": "ID of the form element that this submit button should be associated with"
        },
        "size": {
            "type": "union",
            "values": [
                "xs",
                "sm",
                "md",
                "lg",
                "xl",
                "fullscreen"
            ],
            "required": false,
            "default": "md",
            "description": "Dialog size variant"
        },
        "closeOnBackdrop": {
            "type": "boolean",
            "required": false,
            "default": false,
            "description": "Whether clicking backdrop closes the dialog"
        },
        "closeOnEscape": {
            "type": "boolean",
            "required": false,
            "default": true,
            "description": "Whether pressing escape closes the dialog"
        },
        "id": {
            "type": "string",
            "required": false,
            "default": "form-dialog",
            "description": "Dialog ID for accessibility and button naming"
        }
    },
    "examples": [
        "// Basic form dialog with external form\n<form id=\"edit-profile-form\" onSubmit={handleSubmit}>\n  <FormDialog\n    open={open}\n    title=\"Edit Profile\"\n    onCancel={() => setOpen(false)}\n    formId=\"edit-profile-form\"\n  >\n    <TextField\n      name=\"name\"\n      label=\"Name\"\n      value={name}\n      onChange={(e) => setName(e.target.value)}\n      required\n      fullWidth\n      margin=\"normal\"\n    />\n    <TextField\n      name=\"email\"\n      label=\"Email\"\n      type=\"email\"\n      value={email}\n      onChange={(e) => setEmail(e.target.value)}\n      required\n      fullWidth\n      margin=\"normal\"\n    />\n  </FormDialog>\n</form>",
        "// Form dialog with loading state and custom styling\n<form id=\"create-project-form\" onSubmit={handleSubmit}>\n  <FormDialog\n    open={open}\n    title=\"Create New Project\"\n    onCancel={() => setOpen(false)}\n    formId=\"create-project-form\"\n    loading={isCreating}\n    submitText=\"Create Project\"\n    submitButtonColor=\"success\"\n    variant=\"success\"\n    showIcon={true}\n    iconLayout=\"centered\"\n  >\n    <TextField\n      name=\"projectName\"\n      label=\"Project Name\"\n      value={projectName}\n      onChange={(e) => setProjectName(e.target.value)}\n      required\n      fullWidth\n      margin=\"normal\"\n    />\n    <TextField\n      name=\"description\"\n      label=\"Description\"\n      value={description}\n      onChange={(e) => setDescription(e.target.value)}\n      multiline\n      rows={4}\n      fullWidth\n      margin=\"normal\"\n    />\n  </FormDialog>\n</form>",
        "// Destructive form dialog with confirmation\n<form id=\"delete-account-form\" onSubmit={handleDelete}>\n  <FormDialog\n    open={open}\n    title=\"Delete Account\"\n    onCancel={() => setOpen(false)}\n    formId=\"delete-account-form\"\n    submitText=\"Delete Account\"\n    cancelText=\"Keep Account\"\n    variant=\"error\"\n    showIcon={true}\n    destructive={true}\n    iconLayout=\"large-centered\"\n    disableSubmit={confirmation !== 'DELETE'}\n  >\n    <TextField\n      name=\"confirmation\"\n      label=\"Type 'DELETE' to confirm\"\n      value={confirmation}\n      onChange={(e) => setConfirmation(e.target.value)}\n      required\n      fullWidth\n      margin=\"normal\"\n      error={confirmation !== '' && confirmation !== 'DELETE'}\n      helperText=\"This action cannot be undone\"\n    />\n  </FormDialog>\n</form>",
        "// Contact form with React Hook Form integration\nconst { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();\n\n<form id=\"contact-form\" onSubmit={handleSubmit(onSubmit)}>\n  <FormDialog\n    open={open}\n    title=\"Contact Support\"\n    onCancel={() => setOpen(false)}\n    formId=\"contact-form\"\n    loading={isSubmitting}\n    submitText=\"Send Message\"\n    submitButtonColor=\"info\"\n    size=\"lg\"\n    variant=\"info\"\n    showIcon={true}\n  >\n    <TextField\n      {...register('subject', { required: 'Subject is required' })}\n      label=\"Subject\"\n      error={!!errors.subject}\n      helperText={errors.subject?.message}\n      required\n      fullWidth\n      margin=\"normal\"\n    />\n    <TextField\n      {...register('message', { required: 'Message is required' })}\n      label=\"Message\"\n      error={!!errors.message}\n      helperText={errors.message?.message}\n      required\n      multiline\n      rows={6}\n      fullWidth\n      margin=\"normal\"\n      placeholder=\"Describe your issue or question...\"\n    />\n  </FormDialog>\n</form>"
    ],
    "figmaMapping": {
        "Form Dialog": {
            "variants": [
                "Create Form",
                "Edit Form",
                "Contact Form",
                "Destructive Form",
                "Loading State"
            ],
            "properties": {
                "title": "title",
                "variant": "variant",
                "loading": "loading",
                "destructive": "destructive",
                "iconLayout": "iconLayout",
                "submitText": "submitText",
                "cancelText": "cancelText",
                "size": "size",
                "showIcon": "showIcon"
            }
        }
    },
    "accessibility": {
        "required": [
            "dialog-title",
            "form-association",
            "submit-button",
            "cancel-button",
            "keyboard-navigation"
        ],
        "aria": "Provides dialog accessibility with proper labeling, form association via formId, and focus management",
        "keyboard": "Escape cancels form, Tab navigation through form fields, submit button associates with external form",
        "screenReader": "Announces dialog purpose, form structure, and button states"
    },
    "bestPractices": [
        "Always use FormDialog with an external form element and provide formId prop",
        "Handle form submission logic in the external form's onSubmit handler",
        "Use appropriate form validation libraries (React Hook Form, Formik, etc.) for complex forms",
        "Provide clear and specific submit button text that describes the action",
        "Handle loading states properly with loading prop and disabled buttons",
        "Use destructive prop for irreversible actions to apply error styling",
        "Implement proper form validation and error handling in the external form",
        "Use appropriate variants and showIcon for different form types and visual hierarchy",
        "Consider iconLayout for visual hierarchy (inline for simple forms, large-centered for important actions)",
        "Handle focus management properly when opening/closing dialogs",
        "Provide clear cancel options and handle unsaved changes warnings",
        "Use appropriate dialog sizes based on form complexity",
        "Implement proper keyboard navigation and accessibility",
        "Use disableSubmit prop to control submit button state based on form validation",
        "Ensure submit button is properly associated with form using formId for accessibility"
    ]
}
export const searchVirtualizedList = {
    "name": "SearchableVirtualizedList",
    "description": "Complete searchable virtualized list organism that combines search functionality with high-performance list rendering for large datasets",
    "import": "import { SearchableVirtualizedList } from '@coder/react-design-system';",
    "type": "organism",
    "props": {
        "title": {
            "type": "string",
            "required": false,
            "description": "Optional main title displayed above the search and list"
        },
        "searchPlaceholder": {
            "type": "string",
            "required": true,
            "description": "Placeholder text for the search input field"
        },
        "generateData": {
            "type": "function",
            "typeString": "GenerateDataFn<T>",
            "required": true,
            "description": "Function to generate data for the virtualized list based on search filter"
        },
        "listTitle": {
            "type": "string",
            "required": false,
            "description": "Optional title for the list section (separate from main title)"
        },
        "itemComponent": {
            "type": "component",
            "typeString": "React.ComponentType<{ item: T; onIconClick?: (id: string) => void; index: number; }>",
            "required": true,
            "description": "Component to render each list item, receives item data and event handlers"
        },
        "onItemClick": {
            "type": "function",
            "typeString": "(item: T) => void",
            "required": false,
            "description": "Function called when an item is clicked, receives the item data"
        },
        "containerProps": {
            "type": "object",
            "typeString": "{ maxWidth?: Sizes; minWidth?: Sizes; height?: string; }",
            "required": false,
            "default": "{ maxWidth: \"lg\", minWidth: \"xs\", height: \"450px\" }",
            "description": "Container sizing and layout configuration"
        }
    },
    "examples": [
        "<SearchableVirtualizedList\n  title=\"Employee Directory\"\n  searchPlaceholder=\"Search employees by name, department, or role...\"\n  generateData={generateEmployeeData}\n  listTitle=\"All Employees\"\n  itemComponent={EmployeeCard}\n  onItemClick={(employee) => openEmployeeDetails(employee)}\n  containerProps={{\n    maxWidth: \"xl\",\n    height: \"600px\"\n  }}\n/>",
        "<SearchableVirtualizedList\n  searchPlaceholder=\"Search products...\"\n  generateData={generateProductData}\n  itemComponent={ProductListItem}\n  onItemClick={handleProductSelection}\n  containerProps={{\n    maxWidth: \"md\",\n    height: \"400px\"\n  }}\n/>",
        "<SearchableVirtualizedList\n  title=\"User Management\"\n  searchPlaceholder=\"Search users by email or username...\"\n  generateData={generateUserData}\n  listTitle=\"System Users\"\n  itemComponent={UserManagementItem}\n  onItemClick={(user) => {\n    setSelectedUser(user);\n    setUserDetailsOpen(true);\n  }}\n  containerProps={{\n    maxWidth: \"lg\",\n    minWidth: \"sm\",\n    height: \"500px\"\n  }}\n/>",
        "<SearchableVirtualizedList\n  title=\"Document Library\"\n  searchPlaceholder=\"Search documents, files, or folders...\"\n  generateData={generateDocumentData}\n  itemComponent={DocumentItem}\n  containerProps={{\n    maxWidth: \"sm\",\n    height: \"350px\"\n  }}\n/>"
    ],
    "figmaMapping": {
        "Searchable Virtualized List": {
            "variants": [
                "With Main Title",
                "Without Main Title",
                "With List Title",
                "Compact Layout",
                "Extended Layout",
                "Mobile Responsive"
            ],
            "properties": {
                "title": "title",
                "listTitle": "listTitle",
                "searchPlaceholder": "searchPlaceholder",
                "containerSize": "containerProps.maxWidth",
                "height": "containerProps.height"
            }
        }
    },
    "accessibility": {
        "required": [
            "search-input",
            "list-region",
            "title-labeling",
            "keyboard-navigation",
            "screen-reader-support"
        ],
        "aria": "Provides proper labeling for search input, list region with aria-labelledby, and keyboard navigation support",
        "keyboard": "Full keyboard navigation for search input, list items, and focus management between sections",
        "screenReader": "Announces search functionality, list regions, item counts, and hierarchical structure"
    },
    "bestPractices": [
        "Use SearchableVirtualizedList for large datasets that benefit from search filtering",
        "Provide clear and specific searchPlaceholder text to guide user expectations",
        "Implement debounced search to avoid excessive API calls on every keystroke",
        "Use appropriate containerProps.maxWidth based on content complexity and screen space",
        "Ensure generateData function handles search filtering efficiently",
        "Consider responsive layout behavior with different containerProps.maxWidth values",
        "Provide meaningful titles for accessibility and user orientation",
        "Use listTitle when you need to distinguish the list section from the main title",
        "Implement proper loading and empty states in the generateData function",
        "Handle search input validation and sanitization for security",
        "Use onItemClick for navigation or selection, not for immediate destructive actions",
        "Consider implementing search history or suggestions for better UX",
        "Ensure itemComponent handles focus and selection states properly",
        "Test responsive behavior across different screen sizes and container constraints",
        "Implement proper error handling for search failures",
        "Use appropriate height values that work well with the overall page layout"
    ]
}
export const virtualizedList = {
    "name": "VirtualizedList",
    "description": "High-performance virtualized list component for rendering large datasets efficiently using react-virtuoso",
    "import": "import { VirtualizedList } from '@coder/react-design-system';",
    "type": "molecule",
    "props": {
        "generateData": {
            "type": "function",
            "typeString": "GenerateDataFn<T>",
            "required": true,
            "description": "Function to generate data for the virtualized list"
        },
        "filter": {
            "type": "string",
            "required": true,
            "description": "Filter string to apply to the data generation"
        },
        "title": {
            "type": "string",
            "required": false,
            "description": "Optional title displayed at the top of the list with header styling"
        },
        "itemComponent": {
            "type": "component",
            "typeString": "React.ComponentType<{ item: T; index: number; onIconClick?: (id: string) => void; onClick?: (id: string) => void; }>",
            "required": true,
            "description": "Component to render each list item, receives item data and event handlers"
        },
        "onItemClick": {
            "type": "function",
            "typeString": "(item: T) => void",
            "required": false,
            "description": "Function called when an item is clicked, receives the item data"
        },
        "virtulizedListheight": {
            "type": "string",
            "required": false,
            "default": "400px",
            "description": "Height of the virtualized list container (CSS height value)"
        }
    },
    "examples": [
        "<VirtualizedList\n  generateData={generateEmployeeData}\n  filter={searchTerm}\n  title=\"Employee List\"\n  itemComponent={EmployeeListItem}\n  onItemClick={(employee) => setSelectedEmployee(employee)}\n  virtulizedListheight=\"500px\"\n/>",
        "<VirtualizedList\n  generateData={generateProductData}\n  filter={productFilter}\n  itemComponent={ProductCard}\n  onItemClick={handleProductSelect}\n/>",
        "<VirtualizedList\n  generateData={generateUserData}\n  filter={userSearchQuery}\n  title=\"System Users\"\n  itemComponent={UserListItem}\n  virtulizedListheight=\"300px\"\n  onItemClick={(user) => {\n    setSelectedUser(user);\n    setUserDialogOpen(true);\n  }}\n/>"
    ],
    "figmaMapping": {
        "Virtualized List": {
            "variants": [
                "With Title",
                "Without Title",
                "Custom Height",
                "Different Item Types"
            ],
            "properties": {
                "title": "title",
                "height": "virtulizedListheight",
                "hasHeader": "title"
            }
        }
    },
    "accessibility": {
        "required": [
            "list-role",
            "item-navigation",
            "keyboard-support",
            "screen-reader-support"
        ],
        "aria": "Provides proper list semantics through react-virtuoso and custom list components",
        "keyboard": "Supports keyboard navigation through virtualized items, focus management",
        "screenReader": "Announces list structure, item count, and content properly"
    },
    "bestPractices": [
        "Use VirtualizedList for datasets with 100+ items to improve performance",
        "Ensure itemComponent handles its own event propagation and click handlers",
        "Provide meaningful titles for accessibility and user context",
        "Set appropriate virtulizedListheight based on available screen space",
        "Use generateData function that supports efficient filtering and pagination",
        "Implement proper loading states in itemComponent for async operations",
        "Handle empty states gracefully in the generateData function",
        "Ensure itemComponent is memoized for optimal performance",
        "Use onItemClick for navigation and selection, not for immediate actions",
        "Consider virtualization overhead for small lists (< 50 items)",
        "Implement proper error boundaries for data generation failures",
        "Use consistent item heights for best virtualization performance"
    ]
}


