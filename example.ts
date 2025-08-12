const { Client } = await import("@langchain/langgraph-sdk");

const client = new Client({ apiUrl: "http://localhost:2024"});

// Use the wait method to create and wait for completion in one step
// Using null as thread ID for stateless runs (avoids thread conflicts)
const finalResult = await client.runs.wait(
    null, // Thread ID (null for stateless runs)
    "agent", // Assistant ID
    {
        input: {
            "messages": [
                { "role": "user", "content": "Create a React component based on this Figma design data. The design shows a \"DeleteConfirmation\" modal/dialog with the following elements:\n\n1. A header section with \"Delete item\" title and a close button\n2. An error icon in the center\n3. A descriptive text explaining the deletion consequences\n4. A \"Delete\" button with an icon\n\nKey design details:\n- Modal dimensions: 340x320px\n- Header background: #5D6F81 (dark gray)\n- Delete button: Red background (#D32F2F) with white text\n- Text colors: White for header, dark gray (#4A4A4A) for body text\n- Error icon color: #DC5A49 (red)\n- Typography: Roboto font family\n- Border radius: 5px\n\nPlease use @coder/react-design-system components where possible and create a clean, accessible React component that matches this design."}
            ],
            "figmaRawData": ` metadata:
                name: DAP 2025 MVP
                lastModified: '2025-07-28T13:59:13Z'
                thumbnailUrl: >-
                    https://s3-alpha.figma.com/thumbnails/485f58cf-475f-4c58-8b16-48ebd6bd5738?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQ4GOSFWC4AAMX6DD%2F20250727%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20250727T120000Z&X-Amz-Expires=604800&X-Amz-SignedHeaders=host&X-Amz-Signature=336844be3e0cb87d15073a29ffd90049a9cd7668ca2a0aeb368586bbbc2430a7
                components:
                '1:1772':
                id: '1:1772'
                key: e476fb796900b993dba1990625c1060924eb703a
                name: Variant=h6, Gutter Bottom=False
                componentSetId: '1:1733'
                '1:105':
                id: '1:105'
                key: bbe0aab7efdf3c6d5c93e5d82d8ee5c82b6e3188
                name: Style=Secondary, State=Enabled
                componentSetId: '1:74'
                '1:3769':
                id: '1:3769'
                key: 898ae1c02a6bcfdd425d9b55e5567d334d552e0f
                name: DeleteFilled
                '1:4382':
                id: '1:4382'
                key: 79eacbbf8025b2e9ce285f51457b795bfe319545
                name: CloseFilled
                '1:1758':
                id: '1:1758'
                key: dc6a35f1beb105233e1fb9f704f161ffda51eef5
                name: Variant=body1, Gutter Bottom=False
                componentSetId: '1:1733'
                '126:7330':
                id: '126:7330'
                key: cabcedf4c6dad3352d3eaeae31f8de293331ff35
                name: ErrorOutline
            componentSets:
                '1:1733':
                id: '1:1733'
                key: 3cf5230a7f4cd3241d9df4744ff44dcade73457d
                name: <Typography>
                description: ''
                '1:74':
                id: '1:74'
                key: 365eb5b7bd2008e06c3a1eef8b61867c6a2965f3
                name: Extended FAB
                description: >-
                    Extended FABs are used on screens with long, scrolling views that
                    require persistent access to an action, such as a check-out screen. Do
                    not use an extended FAB in a view that cannot scroll.


                    The FAB can transform into an extended FAB if the screen size is
                    increased, such as when a mobile view is expanded into a desktop view. 
                    nodes:
                    - id: '126:7373'
                        name: DeleteConfirmation
                        type: FRAME
                        layout: layout_XQWW46
                        fills: fill_PNUZ8W
                        borderRadius: 5px
                        children:
                        - id: '126:7374'
                            name: Rectangle 24
                            type: RECTANGLE
                            layout: layout_44697A
                            fills: fill_7TRS7V
                        - id: '126:7375'
                            name: <Typography>
                            type: INSTANCE
                            layout: layout_WIVQSG
                            componentId: '1:1772'
                            componentProperties:
                            - name: Content#61:0
                                value: Delete item
                                type: TEXT
                            - name: Variant
                                value: h6
                                type: VARIANT
                            - name: Gutter Bottom
                                value: 'False'
                                type: VARIANT
                        children:
                        - id: I126:7375;6605:52887
                            name: h6
                            type: TEXT
                            layout: layout_IUVL8Y
                            text: Delete item
                            textStyle: style_JPZABF
                            fills: fill_PNUZ8W
      - id: '126:7376'
        name: Extended FAB
        type: INSTANCE
        layout: layout_6J5KLG
        fills: fill_OERGEG
        borderRadius: 5px
        componentId: '1:105'
        componentProperties:
          - name: Icon#52946:102
            value: '1:3769'
            type: INSTANCE_SWAP
          - name: Label text#53923:602
            value: Delete
            type: TEXT
          - name: Style
            value: Secondary
            type: VARIANT
          - name: State
            value: Enabled
            type: VARIANT
        children:
          - id: I126:7376;53939:32918
            name: state-layer
            type: FRAME
            layout: layout_L9S1OV
            children:
              - id: I126:7376;53939:32919
                name: Icon
                type: INSTANCE
                layout: layout_IFQBVZ
                componentId: '1:3769'
                children:
                  - id: I126:7376;53939:32919;9602:112367
                    name: Vector
                    type: IMAGE-SVG
                    layout: layout_6RSWRE
                    fills: fill_PNUZ8W
              - id: I126:7376;53939:32920
                name: label-text
                type: TEXT
                layout: layout_IUVL8Y
                text: Delete
                textStyle: style_0WRYBP
                fills: fill_PNUZ8W
      - id: '126:7377'
        name: CloseFilled
        type: INSTANCE
        layout: layout_TJARS0
        componentId: '1:4382'
        children:
          - id: I126:7377;7475:54258
            name: Vector
            type: IMAGE-SVG
            layout: layout_NICJ6M
            fills: fill_PNUZ8W
      - id: '126:7378'
        name: <Typography>
        type: INSTANCE
        layout: layout_U2Z0XN
        componentId: '1:1758'
        componentProperties:
          - name: Content#61:0
            value: |-
              Do you really want to delete the  
              selected item?
              After this action you will not be able
               to recover the data.
            type: TEXT
          - name: Variant
            value: body1
            type: VARIANT
          - name: Gutter Bottom
            value: 'False'
            type: VARIANT
        children:
          - id: I126:7378;6605:52865
            name: body1
            type: TEXT
            layout: layout_IUVL8Y
            text: |-
              Do you really want to delete the  
              selected item?
              After this action you will not be able
               to recover the data.
            textStyle: style_YI9ZRI
            fills: fill_2K1DW8
      - id: '126:7379'
        name: Icon
        type: INSTANCE
        layout: layout_NICCYT
        componentId: '126:7330'
        children:
          - id: I126:7379;7475:69430
            name: Vector
            type: IMAGE-SVG
            layout: layout_W49RT7
            fills: fill_PJBLS3
        globalVars:
        styles:
            layout_XQWW46:
            mode: none
            sizing: {}
            dimensions:
                width: 340
                height: 320
            fill_PNUZ8W:
            - '#FDFCFB'
            layout_44697A:
            mode: none
            sizing: {}
            locationRelativeToParent:
                x: 0
                'y': 0
            dimensions:
                width: 340
                height: 58
            fill_7TRS7V:
            - '#5D6F81'
            layout_WIVQSG:
            mode: column
            sizing:
                horizontal: hug
                vertical: hug
            locationRelativeToParent:
                x: 16
                'y': 11
            layout_IUVL8Y:
            mode: none
            sizing:
                horizontal: hug
                vertical: hug
            style_JPZABF:
            fontFamily: Roboto
            fontWeight: 500
            fontSize: 20
            lineHeight: 1.6em
            letterSpacing: 0.7500000298023224%
            textAlignHorizontal: LEFT
            textAlignVertical: TOP
            layout_6J5KLG:
            mode: column
            justifyContent: stretch
            alignItems: stretch
            sizing:
                horizontal: hug
                vertical: fixed
            locationRelativeToParent:
                x: 113
                'y': 256
            dimensions:
                height: 40
            fill_OERGEG:
            - '#D32F2F'
            layout_L9S1OV:
            mode: row
            justifyContent: center
            alignItems: center
            alignSelf: stretch
            gap: 12px
            padding: 16px 20px 16px 16px
            sizing:
                horizontal: fill
                vertical: fill
            layout_IFQBVZ:
            mode: none
            sizing:
                horizontal: fixed
                vertical: fixed
            dimensions:
                width: 24
                height: 24
            layout_6RSWRE:
            mode: none
            sizing: {}
            locationRelativeToParent:
                x: 5
                'y': 3
            dimensions:
                width: 14
                height: 18
            style_0WRYBP:
            fontFamily: Roboto
            fontWeight: 500
            fontSize: 14
            lineHeight: 1.4285714285714286em
            letterSpacing: 0.7142857249294009%
            textAlignHorizontal: CENTER
            textAlignVertical: CENTER
            layout_TJARS0:
            mode: none
            sizing: {}
            locationRelativeToParent:
                x: 305
                'y': 15
            dimensions:
                width: 24
                height: 24
            layout_NICJ6M:
            mode: none
            sizing: {}
            locationRelativeToParent:
                x: 5
                'y': 5
            dimensions:
                width: 14
                height: 14
            layout_U2Z0XN:
            mode: column
            sizing:
                horizontal: fixed
                vertical: hug
            locationRelativeToParent:
                x: 51
                'y': 148
            dimensions:
                width: 238
            style_YI9ZRI:
            fontFamily: Roboto
            fontWeight: 400
            fontSize: 16
            lineHeight: 1.5em
            letterSpacing: 0.937500037252903%
            textAlignHorizontal: CENTER
            textAlignVertical: TOP
            fill_2K1DW8:
            - '#4A4A4A'
            layout_NICCYT:
            mode: none
            sizing: {}
            locationRelativeToParent:
                x: 148
                'y': 84
            dimensions:
                width: 43
                height: 43
            layout_W49RT7:
            mode: none
            sizing: {}
            locationRelativeToParent:
                x: 3.58
                'y': 3.58
            dimensions:
                width: 35.83
                height: 35.83
            fill_PJBLS3:
            - '#DC5A49' `
        }
    }
) as any;

console.log("Full Response:", JSON.stringify(finalResult.generatedCodeInstructions, null, 2));