import { Modal, Button, Input, Label, Form, FieldError, TextField, Tooltip,Spinner} from "@heroui/react";
import { useAppStore } from "./store";
import { useActionState, useState, useMemo } from "react";

export default function SignupPopup() {
    const { error, isSignupOpen, closeSignup, register, setUser } = useAppStore();
    const handleSignup = async (_prevState: any, formData: FormData) => {
        const data = Object.fromEntries(formData);
        const result = await register(data);
        console.log(result)
        if (result?.sucess) {
            setUser(result)
            return { success: result.success }; // This becomes the new 'state'
        }
        return { success: result.false };
    };
    const [state, formAction, isPending] = useActionState(handleSignup, null);

    const [email, setEmail] = useState("");
    const [user, setUserInput] = useState("");
    const [password, setPassword] = useState("");
    const [password1, setPassword1] = useState("");

    // Real-time Validation Logic
    const validateEmail = (value: string) => value.match(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i);
    const validateUser = (value: string) => /^[a-zA-Z][a-zA-Z0-9]{2,49}$/.test(value);
    const validatePassword = (value: string) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/.test(value);

    // Compute error messages in real-time
    const emailError = useMemo(() => email && !validateEmail(email) ? "Invalid email format" : "", [email]);
    const userError = useMemo(() => user && !validateUser(user) ? "3-50 chars, must start with a letter, numbers/letters only" : "", [user]);
    const passwordError = useMemo(() => password && !validatePassword(password) ? "Must include uppercase, lowercase, number, and special char @$!%*?&#" : "", [password]);
    const confirmError = useMemo(() => password1 && password !== password1 ? "Passwords do not match" : "", [password, password1]);
    const isFormInvalid = useMemo(() => {
        // Validation fails if there is any error message
        if (emailError || userError || passwordError || confirmError) return true;

        // Validation fails if required fields are empty
        if (!email || !user || !password || !password1) return true;

        return false;
    }, [email, user, password, password1, emailError, userError, passwordError, confirmError]);

    const passwordRequirements = "Min 8 chars, 1 Uppercase, 1 Lowercase, 1 Number, 1 Special (#%! etc.)"

    return (
        <Modal isOpen={isSignupOpen} onOpenChange={closeSignup} >
            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[360px]">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Icon className="bg-default text-foreground">
                            </Modal.Icon>
                            <Modal.Heading>Sign Up A New Account</Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <Form action={formAction}>
                                <TextField isInvalid={!!emailError}>
                                    <Label>Email</Label>
                                    <Input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                                    <FieldError>{emailError}</FieldError>
                                </TextField>

                                <TextField isInvalid={!!userError}>
                                    <Label>UserName</Label>
                                    <Input name="user" value={user} onChange={(e) => setUserInput(e.target.value)} />
                                    <FieldError>{userError}</FieldError>
                                </TextField>

                                <Tooltip >
                                    <Tooltip.Trigger>
                                        {/* The Trigger must wrap the element that activates the tooltip */}
                                        <TextField isInvalid={!!passwordError}>
                                            <Label>Password</Label>
                                            <Input name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                                            <FieldError>{passwordError}</FieldError>
                                        </TextField>
                                    </Tooltip.Trigger>
                                    <Tooltip.Content placement="right">
                                        {/* Content goes inside this sub-component instead of a prop */}
                                        {passwordRequirements}
                                    </Tooltip.Content>
                                </Tooltip>

                                <TextField isInvalid={!!confirmError}>
                                    <Label>Re-enter Password</Label>
                                    <Input name="password1" type="password" value={password1} onChange={(e) => setPassword1(e.target.value)} />
                                    <FieldError>{confirmError}</FieldError>
                                </TextField>

                                <div className="flex gap-2 py-3">
                                    <Button
                                        type="submit"
                                        variant="primary" isDisabled={isFormInvalid}
                                    >
                                        {isPending && <Spinner size="sm" />}
                                        <span>{isPending ? "Registering..." : "Register"}</span>
                                    </Button>

                                    {state !== null && (
                                        state.success ? (
                                            <p className="text-green-500 text-sm font-medium text-center">
                                                Account created!
                                            </p>
                                        ) : (
                                            <p className="text-red-500 text-sm font-medium text-center">
                                                {error ? error : "Create Account Failure!"}
                                            </p>
                                        )
                                    )}
                                </div>
                            </Form>
                        </Modal.Body>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}
