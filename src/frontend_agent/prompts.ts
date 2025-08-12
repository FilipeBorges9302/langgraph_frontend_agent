const directoryStructure = `- Component & Forms Directory Structure e.g:
            """
                src/
                ├── components/               # Reusable application components
                │   ├── example/
                │   │   ├── ExampleComponent/
                │   │   │   ├── index.ts
                │   │   │   ├── ExampleComponent.tsx
                │   │   │   └── ExampleComponent.test.tsx
                │   └── shared/              # Shared utility components
                ├── forms/                   # Form components organized by domain
                │   ├── auth/                # Authentication forms
                │   │   ├── LoginForm/
                │   │   │   ├── index.ts     # Export file
                │   │   │   ├── LoginForm.tsx # Form component
                │   │   │   └── LoginForm.schema.ts # Validation schema
                │   │   └── RegisterForm/
                │   ├── company/             # Company-related forms
                │   │   ├── CompanyCreateForm/
                │   │   └── CompanyEditForm/
                │   ├── user/                # User profile forms
                │   │   ├── UserProfileForm/
                │   │   └── UserPreferencesForm/
                │   ├── search/              # Search and filtering forms
                │   ├── wizard/              # Multi-step forms
                │   └── dynamic/             # Dynamically generated forms
                ├── pages/                   # Pages that use forms (layout only)
                ├── services/                # API service functions
                └── i18n/                    # Internationalization
                    ├── namespaces.ts
                    └── translations/
                        ├── en.ts
                        └── no.ts
            """
`
const responsiveDesign = `
    - Use the design system's responsive utilities
    - Utilize the theme breakpoints for responsive layouts
    - Design mobile-first and add breakpoints for larger screens
    e.g
        """
            <Box
                sx={(theme) => ({
                    padding: theme.spacing(1),
                    [theme.breakpoints.up('sm')]: {
                    padding: theme.spacing(2),
                    },
                    [theme.breakpoints.up('md')]: {
                    padding: theme.spacing(3),
                    }
                })}
                >
                <Grid container spacing={{ xs: 1, sm: 2, md: 3 }}>
                    <Grid item xs={12} sm={6} md={4}>
                    <Card>
                        {/* Card content */}
                    </Card>
                    </Grid>
                </Grid>
            </Box>
        """
`
const stylingApproach = `
        - Use the "sx" prop for applying theme-aware styles
        - Use the theming system instead of hardcoded values
        - Don't use external CSS or inline styles directly
        - Don't override the component's base styles with global CSS
        e.g
        """
            // Correct styling
            <Box 
            sx={(theme) => ({
                backgroundColor: theme.palette.background.paper,
                padding: theme.spacing(2),
                borderRadius: theme.shape.borderRadius,
                [theme.breakpoints.down('md')]: {
                padding: theme.spacing(1),
                }
            })}
            >
            <Typography variant="body1" color="text.secondary">
                {content}
            </Typography>
            </Box>

            // Incorrect styling
            <div style={{ backgroundColor: '#f5f5f5', padding: '16px', borderRadius: '4px' }}>
            <p style={{ color: '#666' }}>{content}</p>
            </div>
        """
`
const compositionGuidelines = `
    - Use the layout components (Box, Stack, Grid) to structure content,
    - Follow the component hierarchy (atoms → molecules → organisms),
    - Avoid deeply nesting components unnecessarily
    - Use design system spacing values for margins and padding
    e.g 
    """
            <Box sx={{ padding: 2 }}>
            <Typography variant="h4">{t('form.title')}</Typography>
            <Stack spacing={2} mt={2}>
                <TextField 
                id="name-field" 
                name="name" 
                label={t('form.name')} 
                value={name} 
                onChange={handleChange} 
                />
                <TextField 
                id="email-field" 
                name="email" 
                label={t('form.email')} 
                value={email} 
                onChange={handleChange} 
                />
                <Button 
                id="submit-button" 
                name="submit"
                onClick={handleSubmit}
                >
                {t('form.submit')}
                </Button>
            </Stack>
            </Box>
    """
`
const internationalization = `
    - All user-facing text—errors, loading, placeholders—must be internationalized (i18n)
    - Validation schemas are factories that receive the translation function.
    - Namespace Organization
        - App-specific namespaces should be defined in the app's namespaces file:
        """
            // src/i18n/namespaces.ts
            import { COMMON_NAMESPACES } from "@coder/react-internationalization";

            export const APP_NAMESPACES = {
            ...COMMON_NAMESPACES,
            AUTH: "auth",
            DASHBOARD: "dashboard", 
            USER: "user",
            COMPANY: "company",
            EXAMPLE: "example",
            NOT_FOUND: "notFound",
            FORBIDDEN: "forbidden",
            } as const;

            export const AppNamespacesArray = Object.values(APP_NAMESPACES);
        """
    - Translation Structure:
        - Follow this structure when adding translations. Organize by namespace, then by feature/form, including common sections (errors, loading, success):
        """
            // src/i18n/translations/en.ts
            import { APP_NAMESPACES } from "../namespaces";

            export const translations = {
            [APP_NAMESPACES.AUTH]: {
                login: {
                    title: "Welcome to Portal",
                    subtitle: "Sign in to your account",
                    submit: "Sign In",
                    emailPlaceholder: "Email Address",
                    passwordPlaceholder: "Password",
                },
                register: {
                    title: "Create Account",
                    submit: "Register",
                },
                errors: {
                    emailRequired: "Email is required",
                    passwordMinLength: "Password must be at least {{length}} characters",
                    invalidCredentials: "Invalid email or password",
                    passwordsNotMatch: "Passwords do not match",
                },
                loading: {
                    login: "Logging in...",
                },
                success: {
                    login: "Successfully logged in",
                },
            },
            [APP_NAMESPACES.USER]: {
                profile: { /* user profile form fields */ },
                preferences: { /* user preferences */ },
                errors: { /* user validation messages */ },
            },
            [APP_NAMESPACES.COMPANY]: {
                create: { /* company creation form */ },
                edit: { /* company editing form */ },
                errors: { /* company validation errors */ },
            },
            };
        """
    - Adding new translations:
        - Choose the appropriate namespace (AUTH, USER, COMPANY, etc.)
        - Group by feature/form (login, profile, create, etc.)
        - Include common sections: "errors", "loading", "success"
        - Use consistent field names and interpolation patterns
        e.g
        """
            [APP_NAMESPACES.USER]: {
                profile: {
                    title: "User Profile",
                    submit: "Save Changes",
                    firstName: "First Name",
                    email: "Email Address",
                },
                errors: {
                    firstNameRequired: "First name is required",
                    emailInvalid: "Please enter a valid email address",
                },
            },
        """
    - Component Implementation 
        - Most components use a single namespace (default pattern):
        e.g
        """
            const LoginForm = () => {
            const { t } = useTranslation(APP_NAMESPACES.AUTH);
            return (
                <LoginCard
                title={t("login.title")}
                submitText={t("login.submit")}
                emailPlaceholder={t("login.emailPlaceholder")}
                />
            );
            };
        """
    - Use multiple namespaces when component spans different domains
    e.g
    """
        const UserDashboard = () => {
            const { t } = useTranslation([APP_NAMESPACES.DASHBOARD, APP_NAMESPACES.USER]);
            return (
                <div>
                <h1>{t("dashboard.welcome")}</h1>
                <UserCard title={t("user.profile.title")} />
                </div>
            );
        };
    """

`
export const DUVI_AI_CODER_SOFTWARE_SOLUTION = `<DUVI_AI_CODER_SOFTWARE_SOLUTION>
        - A software solution that allows and optimizes the development process of web applications with 3 main layers:
            - Frontend
            - Backend
            - Middleware
        - The middleware is a node.js nest service that acts as a layer of abstraction between the frontend and the backend.
        - The backend is a .Net microservices warped in a API Gateway, it is the layer that contains the business logic and the data access layer.
    </DUVI_AI_CODER_SOFTWARE_SOLUTION>`;

// * This this have all the main guidelines for the frontend layer.
export const DUVI_AI_CODER_FRONTEND_LAYER = `<DUVI_AI_CODER_FRONTEND_LAYER>
    - INFO: The frontend is built with React and MUI, and  it ships with a library of components (@coder/react-design-system) already built and ready to use, 
        and connects to the middleware layer.
    - INFO: Directory Structures (Default this don't reflect the actual client structure of the project, use it as a reference):
    ${directoryStructure}
    -INFO: Composition Guidelines: 
    ${compositionGuidelines}
    -INFO: Styling Approach:
    ${stylingApproach}
    -INFO: Responsive Design:
    ${responsiveDesign}
    -INFO: Internationalization:
    ${internationalization}
    -INFO:  Error Handling Pattern:
    e.g
    """
        <TextField error={!!errors.field} helperText={errors.field} />
        <Button disabled={isLoading}>
        {isLoading ? <CircularProgress size={24} /> : t('form.save')}
        </Button>
        {saveError && <Alert severity="error">{t('errors.saveFailed')}</Alert>} 
    """


</DUVI_AI_CODER_FRONTEND_LAYER>`;


// ? Forms
const zodSchemaPattern = `
    - Use schema factory functions with translation function - NEVER hardcoded text
    - Validation schemas are factories that receive the translation function
    e.g
    """
        // forms/[domain]/[FormName]/[FormName].schema.ts
        import { z } from 'zod';
        import { TFunction } from 'i18next';

        export const companySchema = (t: TFunction) => {
            return z.object({
                name: z.string().min(1, t("errors.nameRequired")),
                email: z.string()
                    .min(1, t("errors.emailRequired"))
                    .email(t("errors.emailInvalid")),
                phone: z.string().optional(),
                industry: z.string().min(1, t("errors.industryRequired")),
                employees: z.number()
                    .min(1, t("errors.employeesMin1") + " 1 " + t("errors.employeesMin2")),
            });
        };

        export type CompanyFormData = z.infer<ReturnType<typeof companySchema>>;

        // ✅ CORRECT patterns:
        name: z.string().min(1, t('errors.nameRequired'))
        email: z.string().min(1, t('errors.emailRequired')).email(t('errors.emailInvalid'))
        employees: z.number().min(1, t('errors.employeesMin1') + ' 1 ' + t('errors.employeesMin2'))

        // ❌ WRONG: Static schema with hardcoded text
        name: z.string().min(1, 'Name is required') // DON'T DO THIS
    """
`
const formImplementation = `
    - Use React Hook Form with zodResolver for validation
    - Use register pattern (not Controller) for form fields
    - Handle server errors with setError for field-specific validation
    e.g
    """
        // forms/company/CompanyForm/CompanyForm.tsx
        import { useForm } from 'react-hook-form';
        import { zodResolver } from '@hookform/resolvers/zod';
        import { useTranslation } from '@coder/react-internationalization';
        import { TextField, Button } from '@coder/react-design-system';
        import { APP_NAMESPACES } from '../../../i18n/namespaces';
        import { companySchema, type CompanyFormData } from './CompanyForm.schema';

        interface CompanyFormProps {
            id?: string; // Form ID for FormDialog association
            initialData?: Partial<CompanyFormData>;
            onSubmit: (data: CompanyFormData) => void | Promise<void>;
            isSubmitting?: boolean;
        }

        export const CompanyForm: React.FC<CompanyFormProps> = ({
            id = "company-form",
            initialData,
            onSubmit,
            isSubmitting = false,
        }) => {
            const { t } = useTranslation(APP_NAMESPACES.COMPANY);
            const formSchema = companySchema(t);

            const {
                register,
                handleSubmit,
                formState: { errors, isValid },
                setError,
            } = useForm<CompanyFormData>({
                resolver: zodResolver(formSchema),
                defaultValues: { name: '', email: '', ...initialData },
            });

            const handleFormSubmit = async (data: CompanyFormData) => {
                try {
                    await onSubmit(data);
                } catch (error) {
                    if (error && typeof error === 'object' && 'fieldErrors' in error) {
                        const fieldErrors = error.fieldErrors as Record<string, string>;
                        Object.entries(fieldErrors).forEach(([field, message]) => {
                            setError(field as keyof CompanyFormData, {
                                type: 'server',
                                message: t(message),
                            });
                        });
                    }
                }
            };

            return (
                <form id={id} onSubmit={handleSubmit(handleFormSubmit)}>
                    <TextField
                        {...register("name")}
                        label={t('fields.name')}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                    />
                    
                    <TextField
                        {...register("email")}
                        type="email"
                        label={t('fields.email')}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                    />
                    
                    <Button
                        type="submit"
                        disabled={!isValid || isSubmitting}
                        loading={isSubmitting}
                    >
                        {t('form.submit')}
                    </Button>
                </form>
            );
        };
    """
`
const formTranslationStructure = `
    - Structure translations by domain namespace with form-specific sections
    - Include common sections: "form", "fields", "errors", "loading", "success"
    - Use consistent field names and interpolation patterns
    e.g
    """
        // i18n/translations/en.ts
        export const translations = {
            [APP_NAMESPACES.COMPANY]: {
                form: { 
                    title: "Company Information", 
                    submit: "Save Company",
                    create: "Create Company",
                    edit: "Edit Company"
                },
                fields: {
                    name: "Company Name",
                    email: "Email Address",
                    phone: "Phone Number",
                    industry: "Industry",
                    employees: "Number of Employees"
                },
                errors: {
                    nameRequired: "Company name is required",
                    emailRequired: "Email is required",
                    emailInvalid: "Please enter a valid email address",
                    industryRequired: "Industry is required",
                    employeesMin1: "Number of employees must be at least",
                    employeesMin2: "employee",
                },
                loading: {
                    submit: "Saving company...",
                },
                success: {
                    create: "Company created successfully",
                    update: "Company updated successfully",
                },
            },
        };
    """
`
const formOrganization = `
    - Create separate form components when:
        - Form has 4+ fields
        - Complex validation logic (cross-field, async validation)
        - Form is reused in multiple places
    - Use inline forms for simple forms with 1-3 fields used only in one place
    - File structure:
    """
        forms/
        [domain]/
            [FormName]/
                index.ts              // Exports
                [FormName].tsx        // Main component
                [FormName].schema.ts  // Zod validation
    """
`
const formDialogUsage = `
    - FormDialog requires external form with formId association
    - Always provide id prop to forms when using with FormDialog
    - Use formId prop in FormDialog to associate with external form
    e.g
    """
        // ✅ External form with FormDialog
        <CompanyForm id="company-form" onSubmit={handleSubmit} />
        <FormDialog
            open={isOpen}
            title="Create Company" 
            onCancel={handleClose}
            formId="company-form"  // Associates submit button with external form
            loading={isSubmitting}
        >
            <CompanyForm 
                id="company-form"
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />
        </FormDialog>
    """
`

// ? Forms rules will only be render when needed.
export const DUVI_AI_CODER_FORMS_LAYER = `<DUVI_AI_CODER_FRONTEND_FORMS_LAYER>
    - INFO: Generate form components with Zod validation, React Hook Form integration, and proper i18n translation support following <DUVI_AI_CODER_FRONTEND_LAYER> standards.
    - INFO: Core Mission: Generate form components with:
        - Zod validation schemas with custom validators and translation functions
        - React Hook Form integration with real-time validation
        - Design system components from @coder/react-design-system
        - Complete i18n support for all text content
    - INFO: Validation & Translations:
    ${zodSchemaPattern}
    - INFO: Form Implementation:
    ${formImplementation}
    - INFO: Translation Structure:
    ${formTranslationStructure}
    - INFO: Organization Guidelines:
    ${formOrganization}
    - INFO: FormDialog Usage:
    ${formDialogUsage}
    - INFO: Key Rules:
        - Use schema factory functions: companySchema(t)
        - Use register pattern (not Controller)
        - Structure: translations[APP_NAMESPACES.DOMAIN].errors.fieldName
        - Always provide id prop to forms when using with FormDialog
        - Use formId prop in FormDialog to associate with external form
</DUVI_AI_CODER_FRONTEND_FORMS_LAYER>`;


export const DESIGN_SYSTEM_RELATED_COMPONENTS = `<DESIGN_SYSTEM_RELATED_COMPONENTS>
    - INFO: The client template already has a design system installed by default (@coder/react-design-system)
    - RULE: Dont import or give instructions to import any component from @coder/react-design-system that is not describe in the <DESIGN_SYSTEM_RELATED_COMPONENTS_LIST>  (Button etc.. import from "@mui/material")
    - RULE: Always provide required props with TypeScript safety with the instructions,
         otherwise the engenier/aiAgent will not be able to use the component correctly.
    - RULE: Use sx prop for theme-aware styling, avoid inline styles
    - RULE: Follow responsive design with theme breakpoints
    - RULE: Components should be imported directly from the design system package e.g "import { alertDialog } from "@coder/react-design-system";"

    <DESIGN_SYSTEM_RELATED_COMPONENTS_LIST>
        {designSystemComponents}
    </DESIGN_SYSTEM_RELATED_COMPONENTS_LIST>

</DESIGN_SYSTEM_RELATED_COMPONENTS>`;